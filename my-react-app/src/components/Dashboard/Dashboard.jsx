import { useAuth } from "../../context/AuthContext";
import api from "../../api/axiosInstance";

function Dashboard() {

    const { user, logout } = useAuth();

    const getProfile = async () => {

        try {

            const response = await api.get("/users/profile");

            alert(JSON.stringify(response.data));

        } catch (error) {

            console.error(error);

        }
    };

    const handleLogout = async () => {
        await logout();
    };

    return (

        <div className="dashboard">

            {/* <h1>Welcome {user?.username}</h1> */}

            <p>Email: {user?.email}</p>

            <button onClick={getProfile}>
                Get Protected Profile
            </button>

            <button onClick={handleLogout}>
                Logout
            </button>

        </div>
    );
}

export default Dashboard;