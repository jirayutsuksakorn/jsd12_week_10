import { useAuthContext } from "../context/AuthContext";

export default function LoginPage() {
    const { user, setUser } = useAuthContext();

    if (!user) {
        return <p className="text-center mt-10">ยังไม่ได้ login</p>;
    }

    return (
        <div className="flex justify-center items-center h-screen bg-green-500">
            <div className="bg-white p-6 rounded shadow w-80 text-center">
                <h1 className="text-2xl font-bold mb-4">Welcome!</h1>

                <p>Email: {user.email}</p>
                <p>Login Time: {user.loginTime}</p>

                <button
                    onClick={() => {
                        localStorage.removeItem("loginData");
                        setUser(null);
                        window.location.href = "/";
                    }}
                    className="bg-red-500 text-white px-4 py-2 rounded mt-4"
                >
                    Logout
                </button>
            </div>
        </div>
    );
}