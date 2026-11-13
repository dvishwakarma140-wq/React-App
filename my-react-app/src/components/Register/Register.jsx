import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

function Register() {

    const { register } = useAuth();

    const navigate = useNavigate();

    // const [username, setUsername] = useState("");

    const [email, setEmail] = useState("");

    const [password, setPassword] = useState("");

    const [error, setError] = useState("");

    const handleRegister = async (e) => {

        e.preventDefault();

        setError("");

        try {

            await register(email, password);

            navigate("/login");

        } catch (err) {

            setError(
                err.response?.data?.message ||
                "Registration failed"
            );
        }
    };

    return (

        <div className="login-container">

            <form onSubmit={handleRegister}>

                <h2>Create Account</h2>

                {error && (
                    <p className="error">{error}</p>
                )}

                {/* <input
                    placeholder="Username"
                    value={username}
                    onChange={e =>
                        setUsername(e.target.value)
                    }
                    required
                /> */}

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={e =>
                        setEmail(e.target.value)
                    }
                    required
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={e =>
                        setPassword(e.target.value)
                    }
                    required
                    minLength={8}
                />

                <button type="submit">
                    Register
                </button>

                <p>
                    Already registered?
                    {" "}
                    <Link to="/login">Login</Link>
                </p>

            </form>

        </div>
    );
}

export default Register;