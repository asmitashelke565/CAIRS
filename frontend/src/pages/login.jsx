import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    ShieldCheck,
    Lock,
    Mail,
    Phone,
    Eye,
    EyeOff,
    AlertCircle,
    CheckCircle2,
} from "lucide-react";

import "../styles/Login.css";

function Login() {
     const navigate = useNavigate();
    const [loginType, setLoginType] = useState("email");

    const [email, setEmail] = useState("");
    const [mobile, setMobile] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);

    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        setError("");
        setSuccess("");

        // -------------------------
        // FRONTEND VALIDATION
        // -------------------------

        if (loginType === "email") {
            if (!email.trim()) {
                setError("Please enter your email address.");
                return;
            }

            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

            if (!emailPattern.test(email)) {
                setError("Please enter a valid email address.");
                return;
            }
        }

        if (loginType === "mobile") {
            if (!mobile.trim()) {
                setError("Please enter your mobile number.");
                return;
            }

            if (!/^[6-9]\d{9}$/.test(mobile)) {
                setError("Enter a valid 10-digit Indian mobile number.");
                return;
            }
        }

        if (!password.trim()) {
            setError("Please enter your password.");
            return;
        }

        if (password.length < 6) {
            setError("Password must contain at least 6 characters.");
            return;
        }

        // -------------------------
        // BACKEND LOGIN
        // -------------------------

        try {
            setLoading(true);

            const response = await fetch(
                "http://localhost:5000/api/auth/login",
                {
                    method: "POST",

                    headers: {
                        "Content-Type": "application/json",
                    },

                    body: JSON.stringify(
                        loginType === "email"
                            ? {
                                  email: email.toLowerCase().trim(),
                                  password: password,
                              }
                            : {
                                  mobile: mobile.trim(),
                                  password: password,
                              }
                    ),
                }
            );

            const data = await response.json();

            // -------------------------
            // LOGIN FAILED
            // -------------------------

            if (!response.ok) {
                setError(
                    data.message ||
                        "Login failed. Please check your credentials."
                );

                return;
            }

            // -------------------------
            // LOGIN SUCCESSFUL
            // -------------------------

            localStorage.setItem("cairToken", data.token);

            localStorage.setItem(
                "cairUser",
                JSON.stringify(data.user)
            );

            if (rememberMe) {
                localStorage.setItem("cairRememberMe", "true");
            } else {
                localStorage.removeItem("cairRememberMe");
            }

           setSuccess("Login successful! 🎉");

console.log("CAIR User:", data.user);

setTimeout(() => {
    navigate("/dashboard");
}, 800);

            // Dashboard redirect आपण पुढच्या step मध्ये add करू.

        } catch (error) {
            console.error("Login error:", error);

            setError(
                "Cannot connect to CAIR server. Please make sure the backend is running."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            {/* BRAND SECTION */}
            <div className="login-card">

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

                {/* LOGIN CONTENT */}
                <div className="login-content">

                    <h2>Welcome Back</h2>

                    <p className="subtitle">
                        Sign in to access the CAIR emergency
                        response system
                    </p>

                    {/* LOGIN TYPE */}
                    <div className="login-tabs">

                        <button
                            type="button"
                            className={
                                loginType === "email"
                                    ? "active-tab"
                                    : ""
                            }
                            onClick={() => {
                                setLoginType("email");
                                setError("");
                                setSuccess("");
                            }}
                        >
                            <Mail size={17} />
                            Email
                        </button>

                        <button
                            type="button"
                            className={
                                loginType === "mobile"
                                    ? "active-tab"
                                    : ""
                            }
                            onClick={() => {
                                setLoginType("mobile");
                                setError("");
                                setSuccess("");
                            }}
                        >
                            <Phone size={17} />
                            Mobile
                        </button>

                    </div>

                    {/* LOGIN FORM */}
                    <form onSubmit={handleLogin}>

                        {/* EMAIL */}
                        {loginType === "email" && (
                            <>
                                <label>
                                    Email Address
                                </label>

                                <div className="input-box">

                                    <Mail size={19} />

                                    <input
                                        type="email"
                                        placeholder="Enter your email"
                                        value={email}
                                        onChange={(e) =>
                                            setEmail(
                                                e.target.value
                                            )
                                        }
                                    />

                                </div>
                            </>
                        )}

                        {/* MOBILE */}
                        {loginType === "mobile" && (
                            <>
                                <label>
                                    Mobile Number
                                </label>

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
                            </>
                        )}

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
                                placeholder="Enter your password"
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

                        {/* OPTIONS */}
                        <div className="login-options">

                            <label className="remember">

                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) =>
                                        setRememberMe(
                                            e.target.checked
                                        )
                                    }
                                />

                                Remember me

                            </label>

                            <button
                                type="button"
                                className="forgot"
                                onClick={() => {
                                    setError(
                                        "Password reset will be connected in the next step."
                                    );
                                    setSuccess("");
                                }}
                            >
                                Forgot Password?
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

                        {/* LOGIN BUTTON */}
                        <button
                            type="submit"
                            className="login-btn"
                            disabled={loading}
                        >
                            {loading
                                ? "Signing In..."
                                : "Sign In"}
                        </button>

                    </form>

                    {/* SECURITY */}
                    <p className="security">
                        🔒 Secure CAIR Emergency Network
                    </p>

                </div>
            </div>
        </div>
    );
}

export default Login;