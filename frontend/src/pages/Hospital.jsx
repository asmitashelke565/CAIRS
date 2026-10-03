import React, { useEffect, useState } from "react";

import {
    ArrowLeft,
    Hospital as HospitalIcon,
    MapPin,
    Phone,
    Navigation,
    Home,
    Map,
    Siren,
    Search,
    Loader2,
} from "lucide-react";

import "../styles/Hospital.css";

function Hospital() {

    const [hospitals, setHospitals] = useState([]);
    const [filteredHospitals, setFilteredHospitals] = useState([]);

    const [search, setSearch] = useState("");
    const [district, setDistrict] = useState("All");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    /*
        Maharashtra bounding box

        south, west, north, east
    */
    const MAHARASHTRA_BBOX =
        "15.6,72.5,22.1,80.9";


    useEffect(() => {
        fetchHospitals();
    }, []);


    const fetchHospitals = async () => {

        setLoading(true);
        setError("");

        try {

            const query = `
                [out:json][timeout:60];

                area["ISO3166-2"="IN-MH"]->.maharashtra;

                (
                    nwr["amenity"="hospital"](area.maharashtra);
                    nwr["healthcare"="hospital"](area.maharashtra);
                    nwr["amenity"="clinic"](area.maharashtra);
                );

                out center tags;
            `;

            const response = await fetch(
                "https://overpass-api.de/api/interpreter",
                {
                    method: "POST",
                    headers: {
                        "Content-Type":
                            "application/x-www-form-urlencoded",
                    },
                    body:
                        "data=" +
                        encodeURIComponent(query),
                }
            );


            if (!response.ok) {
                throw new Error(
                    "Hospital data could not be loaded"
                );
            }


            const data = await response.json();


            const hospitalData =
                data.elements
                    .filter(
                        (item) =>
                            item.tags &&
                            item.tags.name
                    )
                    .map((item) => {

                        const lat =
                            item.lat ||
                            item.center?.lat;

                        const lon =
                            item.lon ||
                            item.center?.lon;

                        return {
                            id: item.id,

                            name:
                                item.tags.name,

                            district:
                                item.tags["addr:district"] ||
                                item.tags["addr:city"] ||
                                item.tags["addr:town"] ||
                                item.tags["addr:suburb"] ||
                                "Maharashtra",

                            city:
                                item.tags["addr:city"] ||
                                item.tags["addr:town"] ||
                                "",

                            address:
                                [
                                    item.tags["addr:housenumber"],
                                    item.tags["addr:street"],
                                    item.tags["addr:locality"],
                                    item.tags["addr:city"],
                                    item.tags["addr:postcode"],
                                ]
                                    .filter(Boolean)
                                    .join(", ") ||
                                "Address not available",

                            phone:
                                item.tags.phone ||
                                item.tags["contact:phone"] ||
                                "",

                            website:
                                item.tags.website ||
                                item.tags["contact:website"] ||
                                "",

                            type:
                                item.tags["amenity"] ||
                                item.tags["healthcare"] ||
                                "Hospital",

                            latitude: lat,
                            longitude: lon,
                        };
                    });


            /*
                Remove duplicate hospital names
            */
            const uniqueHospitals = [];

            const names = new Set();

            hospitalData.forEach((hospital) => {

                const key =
                    hospital.name
                        .trim()
                        .toLowerCase();

                if (!names.has(key)) {

                    names.add(key);

                    uniqueHospitals.push(
                        hospital
                    );
                }
            });


            uniqueHospitals.sort(
                (a, b) =>
                    a.name.localeCompare(
                        b.name
                    )
            );


            setHospitals(
                uniqueHospitals
            );

            setFilteredHospitals(
                uniqueHospitals
            );

        } catch (err) {

            console.error(
                "Hospital loading error:",
                err
            );

            setError(
                "Hospital data load होत नाही. Internet connection check करा."
            );

        } finally {

            setLoading(false);

        }
    };


    /*
        District list
    */
    const districts = [
        "All",
        "Ahmednagar",
        "Akola",
        "Amravati",
        "Aurangabad",
        "Beed",
        "Bhandara",
        "Buldhana",
        "Chandrapur",
        "Dhule",
        "Gadchiroli",
        "Gondia",
        "Hingoli",
        "Jalgaon",
        "Jalna",
        "Kolhapur",
        "Latur",
        "Mumbai",
        "Nagpur",
        "Nanded",
        "Nandurbar",
        "Nashik",
        "Osmanabad",
        "Palghar",
        "Parbhani",
        "Pune",
        "Raigad",
        "Ratnagiri",
        "Sangli",
        "Satara",
        "Sindhudurg",
        "Solapur",
        "Thane",
        "Wardha",
        "Washim",
        "Yavatmal",
    ];


    /*
        Search + District filter
    */
    useEffect(() => {

        let result = [...hospitals];


        if (district !== "All") {

            result =
                result.filter((hospital) =>
                    hospital.district
                        .toLowerCase()
                        .includes(
                            district.toLowerCase()
                        )
                );
        }


        if (search.trim() !== "") {

            const searchText =
                search
                    .toLowerCase()
                    .trim();

            result =
                result.filter(
                    (hospital) =>
                        hospital.name
                            .toLowerCase()
                            .includes(
                                searchText
                            ) ||

                        hospital.city
                            .toLowerCase()
                            .includes(
                                searchText
                            ) ||

                        hospital.district
                            .toLowerCase()
                            .includes(
                                searchText
                            ) ||

                        hospital.address
                            .toLowerCase()
                            .includes(
                                searchText
                            )
                );
        }


        setFilteredHospitals(
            result
        );

    }, [
        search,
        district,
        hospitals,
    ]);


    /*
        Call hospital
    */
    const callHospital = (phone) => {

        if (!phone) {

            alert(
                "या hospital चा phone number उपलब्ध नाही."
            );

            return;
        }

        window.location.href =
            `tel:${phone}`;
    };


    /*
        Open Google Maps
    */
    const openMap = (hospital) => {

        let url;


        if (
            hospital.latitude &&
            hospital.longitude
        ) {

            url =
                `https://www.google.com/maps/search/?api=1&query=${hospital.latitude},${hospital.longitude}`;

        } else {

            url =
                `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                    hospital.name +
                    ", Maharashtra"
                )}`;
        }


        window.open(
            url,
            "_blank"
        );
    };


    return (
        <div className="hospital-page">

            {/* Header */}
            <div className="hospital-header">

                <button
                    className="hospital-back-button"
                    onClick={() =>
                        window.history.back()
                    }
                >
                    <ArrowLeft size={22} />
                </button>

                <div>
                    <h1>Find Hospital</h1>

                    <p>
                        Hospitals across Maharashtra
                    </p>
                </div>

            </div>


            {/* Current Location */}
            <div className="hospital-location-card">

                <div className="hospital-location-icon">
                    <MapPin size={23} />
                </div>

                <div>
                    <span>
                        State
                    </span>

                    <strong>
                        Maharashtra, India
                    </strong>
                </div>

            </div>


            {/* Search */}
            <div className="hospital-search-box">

                <Search size={20} />

                <input
                    type="text"
                    placeholder="Search hospital, city or district..."
                    value={search}
                    onChange={(e) =>
                        setSearch(
                            e.target.value
                        )
                    }
                />

            </div>


            {/* District */}
            <div className="hospital-filter">

                <select
                    value={district}
                    onChange={(e) =>
                        setDistrict(
                            e.target.value
                        )
                    }
                >

                    {districts.map(
                        (item) => (
                            <option
                                key={item}
                                value={item}
                            >
                                {item}
                            </option>
                        )
                    )}

                </select>

            </div>


            {/* Count */}
            <div className="hospital-count">

                <strong>
                    {filteredHospitals.length}
                </strong>

                <span>
                    hospitals found
                </span>

            </div>


            {/* Loading */}
            {loading && (

                <div className="hospital-loading">

                    <Loader2
                        size={28}
                        className="loading-icon"
                    />

                    <p>
                        Maharashtra मधील
                        hospitals शोधत आहे...
                    </p>

                </div>
            )}


            {/* Error */}
            {!loading && error && (

                <div className="hospital-error">

                    <HospitalIcon size={30} />

                    <p>
                        {error}
                    </p>

                    <button
                        onClick={
                            fetchHospitals
                        }
                    >
                        Try Again
                    </button>

                </div>
            )}


            {/* Hospital List */}
            {!loading &&
                !error && (

                    <div className="hospital-list">

                        {filteredHospitals.length === 0 ? (

                            <div className="no-hospitals">

                                <HospitalIcon
                                    size={40}
                                />

                                <h3>
                                    No hospitals found
                                </h3>

                                <p>
                                    Search किंवा
                                    district filter
                                    बदलून पहा.
                                </p>

                            </div>

                        ) : (

                            filteredHospitals.map(
                                (hospital) => (

                                    <div
                                        className="hospital-card"
                                        key={
                                            hospital.id
                                        }
                                    >

                                        {/* Icon */}
                                        <div className="hospital-card-icon">

                                            <HospitalIcon
                                                size={25}
                                            />

                                        </div>


                                        {/* Details */}
                                        <div className="hospital-details">

                                            <h3>
                                                {
                                                    hospital.name
                                                }
                                            </h3>


                                            <div className="hospital-type">

                                                <span>
                                                    {
                                                        hospital.type
                                                    }
                                                </span>

                                            </div>


                                            <div className="hospital-address">

                                                <MapPin
                                                    size={15}
                                                />

                                                <span>
                                                    {
                                                        hospital.address
                                                    }
                                                </span>

                                            </div>


                                            {hospital.phone && (

                                                <div className="hospital-phone">

                                                    <Phone
                                                        size={15}
                                                    />

                                                    <span>
                                                        {
                                                            hospital.phone
                                                        }
                                                    </span>

                                                </div>

                                            )}

                                        </div>


                                        {/* Actions */}
                                        <div className="hospital-actions">

                                            {hospital.phone && (

                                                <button
                                                    className="hospital-call-button"
                                                    onClick={() =>
                                                        callHospital(
                                                            hospital.phone
                                                        )
                                                    }
                                                    title="Call Hospital"
                                                >
                                                    <Phone
                                                        size={18}
                                                    />
                                                </button>

                                            )}


                                            <button
                                                className="hospital-map-button"
                                                onClick={() =>
                                                    openMap(
                                                        hospital
                                                    )
                                                }
                                                title="View Location"
                                            >
                                                <Navigation
                                                    size={18}
                                                />
                                            </button>

                                        </div>

                                    </div>

                                )
                            )

                        )}

                    </div>

                )}


            {/* Emergency SOS */}
            <div className="hospital-sos-card">

                <div>

                    <h2>
                        Medical Emergency?
                    </h2>

                    <p>
                        Send an emergency SOS
                        request for immediate
                        assistance.
                    </p>

                </div>

                <button
                    onClick={() => {
                        window.location.href =
                            "/sos";
                    }}
                >
                    <Siren size={19} />

                    SOS
                </button>

            </div>


            {/* Bottom Navigation */}
            <div className="hospital-bottom-navigation">

                <button
                    onClick={() => {
                        window.location.href =
                            "/dashboard";
                    }}
                >
                    <Home size={20} />

                    <span>
                        Home
                    </span>
                </button>


                <button
                    onClick={() => {
                        window.location.href =
                            "/risk-map";
                    }}
                >
                    <Map size={20} />

                    <span>
                        Risk Map
                    </span>
                </button>


                <button className="active">

                    <HospitalIcon
                        size={20}
                    />

                    <span>
                        Hospitals
                    </span>

                </button>


                <button
                    onClick={() => {
                        window.location.href =
                            "/sos";
                    }}
                >
                    <Siren size={20} />

                    <span>
                        Emergency
                    </span>

                </button>

            </div>

        </div>
    );
}

export default Hospital;