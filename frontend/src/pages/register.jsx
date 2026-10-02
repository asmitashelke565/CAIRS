import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ShieldCheck,
    User,
    Mail,
    Phone,
    Lock,
    Eye,
    EyeOff,
    AlertCircle,
    CheckCircle2,
} from "lucide-react";

import "../styles/Login.css";

function Register() {
    const navigate = useNavigate();
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] =
        useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        // -------------------------
        // VALIDATION
        // -------------------------

        if (!name.trim()) {
            setError("Please enter your full name.");
            return;
        }

        if (!email.trim() && !mobile.trim()) {
            setError("Please enter email or mobile number.");
            return;
        }

        if (email.trim()) {
            const emailPattern =
                /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                setError("Please enter a valid email address.");
                return;
            }
        }

        if (mobile.trim()) {
            if (!/^[6-9]\d{9}$/.test(mobile)) {
                setError(
                    "Enter a valid 10-digit Indian mobile number."
                );
                return;
            }
        }

        if (!password) {
            setError("Please enter a password.");
            return;
        }

        if (password.length < 6) {
            setError(
                "Password must contain at least 6 characters."
            );
            return;
        }

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        // -------------------------
        // BACKEND REGISTER
        // -------------------------

        try {
            setLoading(true);

            const response = await fetch(
                "http://localhost:5000/api/auth/register",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify({
                        name: name.trim(),
                        email: email
                            ? email.toLowerCase().trim()
                            : undefined,
                        mobile: mobile.trim() || undefined,
                        password: password,
                    }),
                }
            );

            const data = await response.json();

            if (!response.ok) {
                setError(
                    data.message ||
                        "Registration failed. Please try again."
                );
                return;
            }

            setSuccess(
                "Account created successfully! 🎉"
            );
            setTimeout(() => {
    navigate("/");
}, 1500);

            // Clear form
            setName("");
            setEmail("");
            setMobile("");
            setPassword("");
            setConfirmPassword("");

            console.log("Registered user:", data.user);

        } catch (error) {
            console.error("Registration error:", error);

            setError(
                "Cannot connect to CAIR server. Please make sure the backend is running."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-card">

                {/* BRAND */}
                <div className="brand">

                    <div className="brand-icon">
                        <ShieldCheck size={34} />
                    </div>

                    <h1>CAIR</h1>

                    <p>
                        AI & IoT Based Climate Resilient
                        Rescue System
                    </p>

                </div>

                {/* REGISTER CONTENT */}
                <div className="login-content">

                    <h2>Create Account</h2>

                    <p className="subtitle">
                        Create your secure CAIR emergency
                        response account
                    </p>

                    <form onSubmit={handleRegister}>

                        {/* NAME */}
                        <label>Full Name</label>

                        <div className="input-box">

                            <User size={19} />

                            <input
                                type="text"
                                placeholder="Enter your full name"
                                value={name}
                                onChange={(e) =>
                                    setName(e.target.value)
                                }
                            />

                        </div>

                        {/* EMAIL */}
                        <label>Email Address</label>

                        <div className="input-box">

                            <Mail size={19} />

                            <input
                                type="email"
                                placeholder="Enter your email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                            />

                        </div>

                        {/* MOBILE */}
                        <label>Mobile Number</label>

                        <div className="input-box">

                            <Phone size={19} />

                            <span className="country-code">
                                +91
                            </span>

                            <input
                                type="tel"
                                placeholder="Enter 10-digit mobile number"
                                value={mobile}
                                maxLength="10"
                                onChange={(e) =>
                                    setMobile(
                                        e.target.value.replace(
                                            /\D/g,
                                            ""
                                        )
                                    )
                                }
                            />

                        </div>

                        {/* PASSWORD */}
                        <label>Password</label>

                        <div className="input-box">

                            <Lock size={19} />

                            <input
                                type={
                                    showPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="Create a password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(
                                        e.target.value
                                    )
                                }
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowPassword(
                                        !showPassword
                                    )
                                }
                            >
                                {showPassword ? (
                                    <EyeOff size={19} />
                                ) : (
                                    <Eye size={19} />
                                )}
                            </button>

                        </div>

                        {/* CONFIRM PASSWORD */}
                        <label>Confirm Password</label>

                        <div className="input-box">

                            <Lock size={19} />

                            <input
                                type={
                                    showConfirmPassword
                                        ? "text"
                                        : "password"
                                }
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChange={(e) =>
                                    setConfirmPassword(
                                        e.target.value
                                    )
                                }
                            />

                            <button
                                type="button"
                                className="password-toggle"
                                onClick={() =>
                                    setShowConfirmPassword(
                                        !showConfirmPassword
                                    )
                                }
                            >
                                {showConfirmPassword ? (
                                    <EyeOff size={19} />
                                ) : (
                                    <Eye size={19} />
                                )}
                            </button>

                        </div>

                        {/* ERROR */}
                        {error && (
                            <div className="message error">

                                <AlertCircle size={18} />

                                <span>{error}</span>

                            </div>
                        )}

                        {/* SUCCESS */}
                        {success && (
                            <div className="message success">

                                <CheckCircle2 size={18} />

                                <span>{success}</span>

                            </div>
                        )}

                        {/* REGISTER BUTTON */}
                        <button
                            type="submit"
                            className="login-btn"
                            disabled={loading}
                        >
                            {loading
                                ? "Creating Account..."
                                : "Create Account"}
                        </button>

                    </form>

                    {/* LOGIN LINK */}
                    <p
                        className="security"
                        style={{
                            cursor: "pointer",
                            color: "#078a68",
                            fontWeight: "600",
                        }}
                        onClick={() =>
                            (window.location.href = "/")
                        }
                    >
                        Already have an account? Sign In
                    </p>

                    <p className="security">
                        🔒 Secure CAIR Emergency Network
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Register;