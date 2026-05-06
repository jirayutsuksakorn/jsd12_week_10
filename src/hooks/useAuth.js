import { useState } from "react";
import { setCookie, deleteCookie } from "../utils/cookieHelper";
import { useNavigate } from "react-router-dom";
import { useAuthContext } from "../context/AuthContext";

export default function useAuth() {
    const navigate = useNavigate();
    const { setUser } = useAuthContext();

    function isValidEmail(email) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    const [email, setEmail] = useState(() => {
        const saved = localStorage.getItem("loginData");
        if (!saved) return "";
        try {
            return JSON.parse(saved).email || "";
        } catch {
            return "";
        }
    });

    const [rememberMe, setRememberMe] = useState(false);
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const [emailErr, setEmailErr] = useState("");
    const [passwordErr, setPasswordErr] = useState("");

    const [successMsg, setSuccessMsg] = useState("");
    const [alertMsg, setAlertMsg] = useState("");

    function handleTogglePassword() {
        setShowPassword(prev => !prev);
    }

    function handleEmailChange(value) {
        setEmail(value);

        if (!value) {
            setEmailErr("Email is required");
        } else if (!isValidEmail(value)) {
            setEmailErr("Invalid email format");
        } else {
            setEmailErr("");
        }
    }

    function handleSubmit() {
        setEmailErr("");
        setPasswordErr("");
        setAlertMsg("");

        let isValid = true;

        if (!email) {
            setEmailErr("Email is required");
            setAlertMsg("กรุณากรอก Email");
            isValid = false;
        } else if (!isValidEmail(email)) {
            setEmailErr("Invalid email format");
            setAlertMsg("รูปแบบ Email ไม่ถูกต้อง");
            isValid = false;
        }

        if (!password) {
            setPasswordErr("Password is required");
            setAlertMsg("กรุณากรอก Password");
            isValid = false;
        }

        if (!isValid) return;

        const timestamp = new Date().toLocaleString("th-TH");

        const loginData = {
            email,
            loginTime: timestamp,
            rememberMe,
        };

        // ✅ เก็บใน Context
        setUser(loginData);

        // ✅ เก็บ localStorage
        localStorage.setItem("loginData", JSON.stringify(loginData));

        if (rememberMe) {
            setCookie("userEmail", email, 7);
        } else {
            deleteCookie("userEmail");
        }

        setSuccessMsg("Login สำเร็จ!");

        // ✅ ไปหน้าใหม่
        navigate("/home");
    }

    return {
        email,
        password,
        setPassword,
        showPassword,
        rememberMe,
        setRememberMe,
        emailErr,
        passwordErr,
        successMsg,
        alertMsg,
        setAlertMsg,
        handleSubmit,
        handleTogglePassword,
        handleEmailChange,
        isValidEmail,
    };
}