import { ArrowLeft, Car } from "lucide-react";
import { useState } from "react";
import "../styles/VehicleDetails.css";

function VehicleDetails() {
    const storedUser = JSON.parse(localStorage.getItem("cairUser")) || {};

    const [vehicleNumber, setVehicleNumber] = useState(
        storedUser.vehicle || "MH 12 AB 1234"
    );

    const [vehicleModel, setVehicleModel] = useState(
        storedUser.vehicleModel || "Maruti Suzuki Swift"
    );

    const [vehicleType, setVehicleType] = useState(
        storedUser.vehicleType || "Car"
    );

    const [editing, setEditing] = useState(false);

    const handleBack = () => {
        window.location.href = "/profile";
    };

    const handleSave = () => {
        const updatedUser = {
            ...storedUser,
            vehicle: vehicleNumber,
            vehicleModel: vehicleModel,
            vehicleType: vehicleType,
        };

        localStorage.setItem(
            "cairUser",
            JSON.stringify(updatedUser)
        );

        setEditing(false);

        alert("Vehicle details updated successfully!");
    };

    return (
        <div className="vehicle-page">

            {/* Header */}
            <header className="vehicle-header">

                <button onClick={handleBack}>
                    <ArrowLeft size={22} />
                </button>

                <h1>Vehicle Details</h1>

            </header>


            {/* Vehicle Card */}
            <section className="vehicle-card">

                <div className="vehicle-icon">
                    <Car size={42} />
                </div>

                <h2>My Vehicle</h2>


                {/* Vehicle Number */}
                <div className="vehicle-field">

                    <label>Vehicle Number</label>

                    {editing ? (
                        <input
                            type="text"
                            value={vehicleNumber}
                            onChange={(e) =>
                                setVehicleNumber(e.target.value)
                            }
                            placeholder="MH 12 AB 1234"
                        />
                    ) : (
                        <strong>{vehicleNumber}</strong>
                    )}

                </div>


                {/* Vehicle Model */}
                <div className="vehicle-field">

                    <label>Vehicle Model</label>

                    {editing ? (
                        <input
                            type="text"
                            value={vehicleModel}
                            onChange={(e) =>
                                setVehicleModel(e.target.value)
                            }
                            placeholder="Maruti Suzuki Swift"
                        />
                    ) : (
                        <strong>{vehicleModel}</strong>
                    )}

                </div>


                {/* Vehicle Type */}
                <div className="vehicle-field">

                    <label>Vehicle Type</label>

                    {editing ? (
                        <select
                            value={vehicleType}
                            onChange={(e) =>
                                setVehicleType(e.target.value)
                            }
                        >
                            <option value="Car">Car</option>
                            <option value="Bike">Bike</option>
                            <option value="SUV">SUV</option>
                            <option value="Truck">Truck</option>
                            <option value="Other">Other</option>
                        </select>
                    ) : (
                        <strong>{vehicleType}</strong>
                    )}

                </div>


                {/* Buttons */}
                {editing ? (

                    <div className="vehicle-buttons">

                        <button
                            className="save-vehicle"
                            onClick={handleSave}
                        >
                            Save Changes
                        </button>

                        <button
                            className="cancel-vehicle"
                            onClick={() => setEditing(false)}
                        >
                            Cancel
                        </button>

                    </div>

                ) : (

                    <button
                        className="edit-vehicle"
                        onClick={() => setEditing(true)}
                    >
                        Edit Vehicle
                    </button>

                )}

            </section>

        </div>
    );
}

export default VehicleDetails;