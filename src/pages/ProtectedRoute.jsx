import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import AuthUser from "../Auth/AuthUser";

const ProtectedRoute = () => {

    const { http } = AuthUser();

    const [loading, setLoading] = useState(true);
    const [isAuthenticated, setIsAuthenticated] = useState(false);

    useEffect(() => {

        const checkAuth = async () => {

            const token = localStorage.getItem("admintoken");

            if (!token) {
                setIsAuthenticated(false);
                setLoading(false);
                return;
            }

            try {

                const res = await http.get("/getme", {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                console.log("AUTH CHECK:", res.data);

                // Token valid
                setIsAuthenticated(true);

            } catch (error) {

                console.log("AUTH FAILED:", error);

                // Token invalid / expired
                localStorage.removeItem("admintoken");
                localStorage.removeItem("admin");

                setIsAuthenticated(false);

            } finally {

                setLoading(false);

            }
        };

        checkAuth();

    }, []);

    if (loading) {
        return <div>Loading...</div>;
    }

    if (!isAuthenticated) {
        return <Navigate to="/login" replace />;
    }

    // Authentication successful
    return <Outlet />;
};

export default ProtectedRoute;