const fs = require("fs");
const path = require("path");
const csv = require("csv-parser");
const mongoose = require("mongoose");
require("dotenv").config();

const Hospital = require("../models/Hospital");

const CSV_FILE = path.join(
    __dirname,
    "hospitals.csv"
);

function clean(value) {
    if (value === undefined || value === null) {
        return "";
    }

    return String(value).trim();
}

function parseNumber(value) {
    if (!value) {
        return null;
    }

    const number = Number(
        String(value)
            .replace(/[^\d.-]/g, "")
            .trim()
    );

    return Number.isFinite(number)
        ? number
        : null;
}

function parseCoordinates(value) {
    if (!value) {
        return {
            latitude: null,
            longitude: null,
        };
    }

    /*
        Supports examples such as:

        18.5204,73.8567
        18.5204, 73.8567
        (18.5204, 73.8567)
    */

    const match = String(value).match(
        /(-?\d+(?:\.\d+)?)\s*,\s*(-?\d+(?:\.\d+)?)/
    );

    if (!match) {
        return {
            latitude: null,
            longitude: null,
        };
    }

    return {
        latitude: Number(match[1]),
        longitude: Number(match[2]),
    };
}

function normalizeCategory(value) {
    const text = clean(value);

    if (!text) {
        return "Hospital";
    }

    return text;
}

function normalizeSpecializations(value) {
    if (!value) {
        return [];
    }

    return String(value)
        .split(/[,;|]/)
        .map((item) => item.trim())
        .filter(Boolean);
}

function createEmergencySuitable(
    hospitalName,
    category,
    specialization
) {
    const text = `
        ${hospitalName}
        ${category}
        ${specialization.join(" ")}
    `.toLowerCase();

    const emergencyKeywords = [
        "general hospital",
        "multi speciality",
        "multispeciality",
        "multi-speciality",
        "district hospital",
        "civil hospital",
        "government hospital",
        "government medical",
        "medical college",
        "trauma",
        "emergency",
        "critical care",
        "community health centre",
        "community health center",
        "sub district hospital",
        "sub-district hospital",
    ];

    return emergencyKeywords.some(
        (keyword) => text.includes(keyword)
    );
}

function createSpecialized(
    hospitalName,
    category,
    specialization
) {
    const text = `
        ${hospitalName}
        ${category}
        ${specialization.join(" ")}
    `.toLowerCase();

    const specializedKeywords = [
        "eye",
        "ophthalm",
        "ophthalmology",
        "dental",
        "dentist",
        "derma",
        "dermatology",
        "skin hospital",
        "fertility",
        "ivf",
        "ayurved",
        "homeopathy",
        "veterinary",
        "vet hospital",
    ];

    return specializedKeywords.some(
        (keyword) => text.includes(keyword)
    );
}

async function importHospitals() {
    try {
        console.log("");
        console.log(
            "========================================"
        );
        console.log(
            " CAIR - INDIA HOSPITAL DATA IMPORT"
        );
        console.log(
            "========================================"
        );
        console.log("");

        if (!fs.existsSync(CSV_FILE)) {
            console.error(
                "❌ hospitals.csv not found."
            );

            console.log("");
            console.log(
                "Expected location:"
            );
            console.log(CSV_FILE);

            process.exit(1);
        }

        console.log(
            "Connecting to MongoDB..."
        );

        await mongoose.connect(
            process.env.MONGO_URI
        );

        console.log(
            "MongoDB connected successfully ✅"
        );

        console.log("");
        console.log(
            "Reading hospital CSV..."
        );

        const hospitals = [];

        fs.createReadStream(CSV_FILE)
            .pipe(
                csv({
                    mapHeaders: ({
                        header,
                    }) =>
                        clean(header)
                            .toLowerCase()
                            .replace(
                                /[^a-z0-9]+/g,
                                "_"
                            )
                            .replace(
                                /^_|_$/g,
                                ""
                            ),
                })
            )
            .on("data", (row) => {
                /*
                    Try common column names used
                    by Indian hospital datasets.
                */

                const hospitalName =
                    clean(
                        row.hospital_name ||
                            row.name ||
                            row.hospital ||
                            row.facility_name
                    );

                if (!hospitalName) {
                    return;
                }

                const state =
                    clean(
                        row.state ||
                            row.state_name
                    );

                const district =
                    clean(
                        row.district ||
                            row.district_name
                    );

                const city =
                    clean(
                        row.city ||
                            row.town ||
                            row.location
                    );

                const category =
                    normalizeCategory(
                        row.hospital_category ||
                            row.category ||
                            row.hospital_type ||
                            row.type
                    );

                const specialization =
                    normalizeSpecializations(
                        row.specializations ||
                            row.specialization ||
                            row.services
                    );

                let latitude =
                    parseNumber(
                        row.latitude ||
                            row.lat
                    );

                let longitude =
                    parseNumber(
                        row.longitude ||
                            row.lng ||
                            row.lon
                    );

                /*
                    If latitude/longitude are
                    stored together, parse them.
                */

                if (
                    latitude === null ||
                    longitude === null
                ) {
                    const coordinates =
                        parseCoordinates(
                            row.location_coordinates ||
                                row.coordinates ||
                                row.geo_code ||
                                row.geocode ||
                                row.location_coordinate
                        );

                    latitude =
                        coordinates.latitude;

                    longitude =
                        coordinates.longitude;
                }

                const address =
                    clean(
                        row.address ||
                            row.facility_address ||
                            row.location_address
                    );

                const pincode =
                    clean(
                        row.pincode ||
                            row.pin_code ||
                            row.pin
                    );

                const phone =
                    clean(
                        row.phone ||
                            row.contact_number ||
                            row.mobile ||
                            row.telephone
                    );

                const email =
                    clean(
                        row.email ||
                            row.email_address
                    );

                const website =
                    clean(
                        row.website ||
                            row.website_link ||
                            row.web_site
                    );

                const emergencySuitable =
                    createEmergencySuitable(
                        hospitalName,
                        category,
                        specialization
                    );

                const specialized =
                    createSpecialized(
                        hospitalName,
                        category,
                        specialization
                    );

                hospitals.push({
                    name: hospitalName,

                    state,

                    district,

                    city,

                    address,

                    pincode,

                    category,

                    specialization,

                    phone,

                    email,

                    website,

                    latitude,

                    longitude,

                    emergencySuitable,

                    specialized,

                    source:
                        "Government Hospital Directory",
                });
            })
            .on("end", async () => {
                try {
                    console.log("");
                    console.log(
                        `CSV records found: ${hospitals.length}`
                    );

                    if (hospitals.length === 0) {
                        console.error(
                            "❌ No hospital records found."
                        );

                        await mongoose.disconnect();
                        process.exit(1);
                    }

                    /*
                        Remove exact duplicate
                        hospital names + state.
                    */

                    const uniqueHospitals = [];
                    const seen = new Set();

                    for (const hospital of hospitals) {
                        const key =
                            `${hospital.name}`
                                .toLowerCase()
                                .trim() +
                            "|" +
                            hospital.state
                                .toLowerCase()
                                .trim();

                        if (!seen.has(key)) {
                            seen.add(key);

                            uniqueHospitals.push(
                                hospital
                            );
                        }
                    }

                    console.log(
                        `Unique hospitals: ${uniqueHospitals.length}`
                    );

                    console.log("");
                    console.log(
                        "Importing into MongoDB..."
                    );

                    /*
                        Delete previous imported
                        government directory data.
                    */

                    await Hospital.deleteMany({
                        source:
                            "Government Hospital Directory",
                    });

                    /*
                        Insert in batches.
                    */

                    const BATCH_SIZE = 500;

                    let inserted = 0;

                    for (
                        let i = 0;
                        i <
                        uniqueHospitals.length;
                        i += BATCH_SIZE
                    ) {
                        const batch =
                            uniqueHospitals.slice(
                                i,
                                i + BATCH_SIZE
                            );

                        await Hospital.insertMany(
                            batch,
                            {
                                ordered: false,
                            }
                        );

                        inserted += batch.length;

                        console.log(
                            `Imported ${inserted}/${uniqueHospitals.length}`
                        );
                    }

                    console.log("");
                    console.log(
                        "========================================"
                    );
                    console.log(
                        " IMPORT COMPLETED SUCCESSFULLY ✅"
                    );
                    console.log(
                        "========================================"
                    );

                    console.log(
                        `Total hospitals: ${inserted}`
                    );

                    console.log("");

                    await mongoose.disconnect();

                    process.exit(0);
                } catch (error) {
                    console.error(
                        "❌ Import error:",
                        error
                    );

                    await mongoose.disconnect();

                    process.exit(1);
                }
            })
            .on("error", async (error) => {
                console.error(
                    "❌ CSV reading error:",
                    error
                );

                await mongoose.disconnect();

                process.exit(1);
            });
    } catch (error) {
        console.error(
            "❌ Database error:",
            error
        );

        process.exit(1);
    }
}

importHospitals();