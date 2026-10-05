const express = require("express");

const router = express.Router();

const OVERPASS_SERVERS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
];

function toRadians(value) {
    return (value * Math.PI) / 180;
}

function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;

    const dLat = toRadians(lat2 - lat1);
    const dLon = toRadians(lon2 - lon1);

    const a =
        Math.sin(dLat / 2) ** 2 +
        Math.cos(toRadians(lat1)) *
            Math.cos(toRadians(lat2)) *
            Math.sin(dLon / 2) ** 2;

    const c =
        2 * Math.atan2(
            Math.sqrt(a),
            Math.sqrt(1 - a)
        );

    return R * c;
}

function isSpecializedHospital(name = "") {
    const text = name.toLowerCase();

    const keywords = [
        "eye",
        "ophthalm",
        "ophthalmology",
        "dental",
        "dentist",
        "skin",
        "derma",
        "dermatology",
        "fertility",
        "ivf",
        "ayurved",
        "homeopathy",
        "veterinary",
        "vet clinic",
    ];

    return keywords.some((keyword) =>
        text.includes(keyword)
    );
}

function isEmergencySuitable(name = "") {
    const text = name.toLowerCase();

    const keywords = [
        "general hospital",
        "multi speciality",
        "multispeciality",
        "multi-speciality",
        "medical college",
        "civil hospital",
        "district hospital",
        "government hospital",
        "government medical",
        "trauma",
        "emergency",
        "community health",
        "sub district",
        "sub-district",
        "health centre",
        "health center",
    ];

    return keywords.some((keyword) =>
        text.includes(keyword)
    );
}

async function fetchFromOverpass(query) {
    let lastError = null;

    for (const server of OVERPASS_SERVERS) {
        try {
            const url =
                `${server}?data=` +
                encodeURIComponent(query);

            const response = await fetch(url, {
                method: "GET",
                headers: {
                    Accept: "application/json",
                    "User-Agent":
                        "CAIR-Emergency-App/1.0",
                },
            });

            if (!response.ok) {
                lastError = new Error(
                    `Overpass API returned ${response.status}`
                );

                console.log(
                    `Overpass server failed: ${server} - ${response.status}`
                );

                continue;
            }

            return await response.json();
        } catch (error) {
            lastError = error;

            console.log(
                `Overpass server error: ${server}`,
                error.message
            );
        }
    }

    throw (
        lastError ||
        new Error("All Overpass servers failed")
    );
}

/*
    Basic hospital route
*/
router.get("/", (req, res) => {
    res.json({
        message: "Hospital route is working",
    });
});

/*
    Nearby hospitals
*/
router.get("/nearby", async (req, res) => {
    try {
        const latitude = Number(
            req.query.latitude
        );

        const longitude = Number(
            req.query.longitude
        );

        if (
            !Number.isFinite(latitude) ||
            !Number.isFinite(longitude)
        ) {
            return res.status(400).json({
                message:
                    "Valid latitude and longitude are required.",
            });
        }

        console.log(
            `Searching hospitals near ${latitude}, ${longitude}`
        );

        const query = `
            [out:json][timeout:60];

            (
                nwr["amenity"="hospital"]
                    (around:30000,${latitude},${longitude});

                nwr["healthcare"="hospital"]
                    (around:30000,${latitude},${longitude});
            );

            out center tags;
        `;

        const data =
            await fetchFromOverpass(query);

        const hospitals = data.elements
            .map((item) => {
                const tags = item.tags || {};

                const hospitalLatitude =
                    item.lat ??
                    item.center?.lat ??
                    null;

                const hospitalLongitude =
                    item.lon ??
                    item.center?.lon ??
                    null;

                if (
                    !tags.name ||
                    hospitalLatitude === null ||
                    hospitalLongitude === null
                ) {
                    return null;
                }

                const name =
                    tags.name.trim();

                const distanceKm =
                    calculateDistance(
                        latitude,
                        longitude,
                        hospitalLatitude,
                        hospitalLongitude
                    );

                const specialized =
                    isSpecializedHospital(name);

                const emergencySuitable =
                    isEmergencySuitable(name);

                const address = [
                    tags["addr:housenumber"],
                    tags["addr:street"],
                    tags["addr:locality"],
                    tags["addr:suburb"],
                    tags["addr:city"],
                    tags["addr:district"],
                    tags["addr:postcode"],
                ]
                    .filter(
                        (value) =>
                            value &&
                            String(value).trim()
                    )
                    .join(", ");

                return {
                    id: `${item.type}-${item.id}`,

                    name,

                    address:
                        address ||
                        "Address not available",

                    phone:
                        tags.phone ||
                        tags["contact:phone"] ||
                        "",

                    website:
                        tags.website ||
                        tags["contact:website"] ||
                        "",

                    latitude:
                        hospitalLatitude,

                    longitude:
                        hospitalLongitude,

                    distanceKm:
                        Number(
                            distanceKm.toFixed(2)
                        ),

                    specialized,

                    emergencySuitable,
                };
            })
            .filter(Boolean);

        /*
            Remove duplicate hospital names
        */
        const uniqueHospitals = [];

        const seenNames = new Set();

        for (const hospital of hospitals) {
            const key =
                hospital.name
                    .toLowerCase()
                    .trim();

            if (!seenNames.has(key)) {
                seenNames.add(key);
                uniqueHospitals.push(
                    hospital
                );
            }
        }

        /*
            Sort:
            1. Emergency suitable hospitals
            2. Non-specialized hospitals
            3. Shortest distance
        */
        uniqueHospitals.sort(
            (a, b) => {
                if (
                    a.emergencySuitable !==
                    b.emergencySuitable
                ) {
                    return a.emergencySuitable
                        ? -1
                        : 1;
                }

                if (
                    a.specialized !==
                    b.specialized
                ) {
                    return a.specialized
                        ? 1
                        : -1;
                }

                return (
                    a.distanceKm -
                    b.distanceKm
                );
            }
        );

        /*
            Return nearest 30 hospitals
        */
        const nearbyHospitals =
            uniqueHospitals.slice(0, 30);

        console.log(
            `Found ${nearbyHospitals.length} nearby hospitals`
        );

        res.status(200).json({
            success: true,

            userLocation: {
                latitude,
                longitude,
            },

            radiusKm: 30,

            count:
                nearbyHospitals.length,

            hospitals:
                nearbyHospitals,
        });
    } catch (error) {
        console.error(
            "Nearby hospital error:",
            error
        );

        res.status(500).json({
            success: false,

            message:
                "Failed to fetch nearby hospitals",

            error: error.message,
        });
    }
});

module.exports = router;