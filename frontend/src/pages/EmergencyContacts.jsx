import {
    ArrowLeft,
    User,
    Plus,
    Trash2,
    Edit2,
    Phone,
} from "lucide-react";

import { useEffect, useState } from "react";

import "../styles/EmergencyContacts.css";

function EmergencyContacts() {
    const storedUser =
        JSON.parse(localStorage.getItem("cairUser")) || {};

    const userId = storedUser.id;

    const [contacts, setContacts] = useState([]);

    const [showForm, setShowForm] = useState(false);

    const [editingId, setEditingId] = useState(null);

    const [name, setName] = useState("");

    const [relationship, setRelationship] = useState("");

    const [customRelationship, setCustomRelationship] =
        useState("");

    const [phone, setPhone] = useState("");

    const [loading, setLoading] = useState(true);


    // ================================
    // LOAD CONTACTS FROM MONGODB
    // ================================

    const loadContacts = async () => {
        try {
            if (!userId) {
                console.error("User ID not found");
                setLoading(false);
                return;
            }

            const response = await fetch(
                `http://localhost:5000/api/contacts/${userId}`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || "Failed to load contacts"
                );
            }

            setContacts(data.contacts || []);

        } catch (error) {
            console.error("Load contacts error:", error);

            alert(
                "Failed to load emergency contacts."
            );
        } finally {
            setLoading(false);
        }
    };


    // Load contacts when page opens
    useEffect(() => {
        loadContacts();
    }, []);


    // ================================
    // BACK
    // ================================

    const handleBack = () => {
        window.location.href = "/profile";
    };


    // ================================
    // ADD CONTACT
    // ================================

    const handleAddContact = () => {
        setEditingId(null);

        setName("");

        setRelationship("");

        setCustomRelationship("");

        setPhone("");

        setShowForm(true);
    };


    // ================================
    // EDIT CONTACT
    // ================================

    const handleEdit = (contact) => {
        setEditingId(contact._id);

        setName(contact.name);

        const relationships = [
            "Mom",
            "Dad",
            "Brother",
            "Sister",
            "Friend",
            "Relative",
            "Colleague",
        ];

        if (
            relationships.includes(
                contact.relation
            )
        ) {
            setRelationship(
                contact.relation
            );

            setCustomRelationship("");

        } else {
            setRelationship("Other");

            setCustomRelationship(
                contact.relation || ""
            );
        }

        setPhone(contact.phone);

        setShowForm(true);
    };


    // ================================
    // SAVE CONTACT
    // ================================

    const handleSave = async () => {
        if (!name.trim()) {
            alert("Please enter contact name.");
            return;
        }

        if (!relationship) {
            alert("Please select relationship.");
            return;
        }

        if (
            relationship === "Other" &&
            !customRelationship.trim()
        ) {
            alert("Please enter relationship.");
            return;
        }

        if (!phone.trim()) {
            alert("Please enter phone number.");
            return;
        }

        if (!userId) {
            alert("User not found. Please login again.");
            return;
        }


        const finalRelationship =
            relationship === "Other"
                ? customRelationship.trim()
                : relationship;


        try {

            // ================================
            // EDIT EXISTING CONTACT
            // ================================

            if (editingId) {

                const response = await fetch(
                    `http://localhost:5000/api/contacts/${editingId}`,
                    {
                        method: "PUT",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify({
                            name: name.trim(),
                            phone: phone.trim(),
                            relation:
                                finalRelationship,
                        }),
                    }
                );


                const data =
                    await response.json();


                if (!response.ok) {
                    throw new Error(
                        data.message ||
                        "Failed to update contact"
                    );
                }


                setContacts((previousContacts) =>
                    previousContacts.map(
                        (contact) =>
                            contact._id ===
                            editingId
                                ? data.contact
                                : contact
                    )
                );


                alert(
                    "Emergency contact updated successfully!"
                );

            }

            // ================================
            // ADD NEW CONTACT
            // ================================

            else {

                const response = await fetch(
                    "http://localhost:5000/api/contacts",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json",
                        },

                        body: JSON.stringify({
                            userId: userId,

                            name: name.trim(),

                            phone: phone.trim(),

                            relation:
                                finalRelationship,
                        }),
                    }
                );


                const data =
                    await response.json();


                if (!response.ok) {
                    throw new Error(
                        data.message ||
                        "Failed to add contact"
                    );
                }


                setContacts((previousContacts) => [
                    data.contact,
                    ...previousContacts,
                ]);


                alert(
                    "Emergency contact added successfully!"
                );
            }


            // Clear form

            setShowForm(false);

            setName("");

            setRelationship("");

            setCustomRelationship("");

            setPhone("");

            setEditingId(null);

        } catch (error) {

            console.error(
                "Save contact error:",
                error
            );

            alert(
                error.message ||
                "Failed to save emergency contact."
            );
        }
    };


    // ================================
    // DELETE CONTACT
    // ================================

    const handleDelete = async (id) => {

        const confirmDelete =
            window.confirm(
                "Are you sure you want to delete this contact?"
            );


        if (!confirmDelete) {
            return;
        }


        try {

            const response = await fetch(
                `http://localhost:5000/api/contacts/${id}`,
                {
                    method: "DELETE",
                }
            );


            const data =
                await response.json();


            if (!response.ok) {
                throw new Error(
                    data.message ||
                    "Failed to delete contact"
                );
            }


            setContacts((previousContacts) =>
                previousContacts.filter(
                    (contact) =>
                        contact._id !== id
                )
            );


            alert(
                "Emergency contact deleted successfully!"
            );

        } catch (error) {

            console.error(
                "Delete contact error:",
                error
            );

            alert(
                error.message ||
                "Failed to delete contact."
            );
        }
    };


    return (
        <div className="contacts-page">

            {/* Header */}

            <header className="contacts-header">

                <button onClick={handleBack}>
                    <ArrowLeft size={22} />
                </button>

                <h1>
                    Emergency Contacts
                </h1>

            </header>


            {/* Add Contact Button */}

            {!showForm && (
                <button
                    className="add-contact-main"
                    onClick={handleAddContact}
                >
                    <Plus size={20} />

                    Add Emergency Contact
                </button>
            )}


            {/* Contact Form */}

            {showForm && (
                <section className="contact-form-card">

                    <h2>
                        {editingId
                            ? "Edit Contact"
                            : "Add Contact"}
                    </h2>


                    {/* Name */}

                    <label>
                        Name
                    </label>

                    <input
                        type="text"
                        placeholder="Enter contact name"
                        value={name}
                        onChange={(e) =>
                            setName(
                                e.target.value
                            )
                        }
                    />


                    {/* Relationship */}

                    <label>
                        Relationship
                    </label>

                    <select
                        value={relationship}
                        onChange={(e) => {

                            setRelationship(
                                e.target.value
                            );

                            if (
                                e.target.value !==
                                "Other"
                            ) {
                                setCustomRelationship(
                                    ""
                                );
                            }
                        }}
                    >

                        <option value="">
                            Select relationship
                        </option>

                        <option value="Mom">
                            Mom
                        </option>

                        <option value="Dad">
                            Dad
                        </option>

                        <option value="Brother">
                            Brother
                        </option>

                        <option value="Sister">
                            Sister
                        </option>

                        <option value="Friend">
                            Friend
                        </option>

                        <option value="Relative">
                            Relative
                        </option>

                        <option value="Colleague">
                            Colleague
                        </option>

                        <option value="Other">
                            Other
                        </option>

                    </select>


                    {/* Custom Relationship */}

                    {relationship === "Other" && (
                        <input
                            type="text"
                            placeholder="Enter relationship"
                            value={
                                customRelationship
                            }
                            onChange={(e) =>
                                setCustomRelationship(
                                    e.target.value
                                )
                            }
                        />
                    )}


                    {/* Phone */}

                    <label>
                        Phone Number
                    </label>

                    <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={phone}
                        onChange={(e) =>
                            setPhone(
                                e.target.value
                            )
                        }
                    />


                    {/* Buttons */}

                    <div className="form-buttons">

                        <button
                            className="save-contact"
                            onClick={handleSave}
                        >
                            {editingId
                                ? "Update Contact"
                                : "Save Contact"}
                        </button>


                        <button
                            className="cancel-contact"
                            onClick={() => {

                                setShowForm(false);

                                setName("");

                                setRelationship("");

                                setCustomRelationship("");

                                setPhone("");

                                setEditingId(null);
                            }}
                        >
                            Cancel
                        </button>

                    </div>

                </section>
            )}


            {/* Contacts List */}

            <section className="contacts-list">

                <h2>
                    Saved Contacts
                </h2>


                {loading ? (

                    <div className="no-contacts">
                        <p>
                            Loading contacts...
                        </p>
                    </div>

                ) : contacts.length === 0 ? (

                    <div className="no-contacts">

                        <User size={35} />

                        <p>
                            No emergency contacts added yet.
                        </p>

                        <small>
                            Add a trusted person for emergencies.
                        </small>

                    </div>

                ) : (

                    contacts.map((contact) => (

                        <div
                            className="contact-card"
                            key={contact._id}
                        >

                            <div className="contact-avatar">
                                <User size={25} />
                            </div>


                            <div className="contact-info">

                                <strong>
                                    {contact.name}
                                </strong>

                                <span>
                                    {contact.relation}
                                </span>

                                <span>
                                    <Phone size={14} />

                                    {contact.phone}
                                </span>

                            </div>


                            <div className="contact-actions">

                                <button
                                    onClick={() =>
                                        handleEdit(
                                            contact
                                        )
                                    }
                                    title="Edit"
                                >
                                    <Edit2 size={17} />
                                </button>


                                <button
                                    onClick={() =>
                                        handleDelete(
                                            contact._id
                                        )
                                    }
                                    title="Delete"
                                >
                                    <Trash2 size={17} />
                                </button>

                            </div>

                        </div>

                    ))

                )}

            </section>

        </div>
    );
}

export default EmergencyContacts;