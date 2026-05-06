import InputField from "./InputField";
import Button from "./Button";
import Alert from "./Alert";

import useAuth from "../hooks/useAuth";

export default function LoginForm() {

    const {
        email,
        handleEmailChange,

        password,
        setPassword,

        showPassword,

        rememberMe,
        setRememberMe,

        emailErr,
        passwordErr,

        successMsg,

        handleSubmit,
        handleTogglePassword,

        alertMsg,
        setAlertMsg,

        isValidEmail,
    } = useAuth();

    return (

        // ✅ พื้นหลัง + จัดกลาง
        <div className="flex justify-center items-center h-screen bg-gradient-to-r from-blue-500 to-indigo-600">

            {/* ✅ Card */}
            <div className="bg-white p-6 rounded-2xl shadow-lg w-80">

                <h1 className="text-2xl font-bold mb-4 text-center">
                    Login Form
                </h1>

                <InputField
                    label="Email"
                    type="email"
                    value={email}
                    onChange={(e) =>
                        handleEmailChange(e.target.value)
                    }
                    error={emailErr}
                />

                <InputField
                    label="Password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                    error={passwordErr}
                />

                <button
                    type="button"
                    onClick={handleTogglePassword}
                    className="text-sm text-gray-500 mb-4"
                >
                    {showPassword ? "Hide Password" : "Show Password"}
                </button>

                <div className="mb-4 flex gap-2 items-center">
                    <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) =>
                            setRememberMe(e.target.checked)
                        }
                    />
                    <label>Remember me</label>
                </div>

                <Button
                    onClick={handleSubmit}
                    disabled={
                        !email ||
                        !password ||
                        !isValidEmail(email)
                    }
                >
                    Submit
                </Button>

                <p className="text-green-600 mt-3 text-center">
                    {successMsg}
                </p>

                <Alert
                    message={alertMsg}
                    onClose={() => setAlertMsg("")}
                />
            </div>

        </div>
    );
}