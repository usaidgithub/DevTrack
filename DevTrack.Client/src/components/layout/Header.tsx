import { useState } from "react";
import { LogOut} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";

import { useAuth } from "../../contexts/AuthContext";

function Header() {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();

    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [logoutError, setLogoutError] = useState("");

    const pageTitles: Record<string, string> = {
        "/": "Dashboard",
        "/dashboard": "Dashboard",
        "/projects": "Projects",
        "/kanban": "Kanban Board",
        "/tasks": "My Tasks",
    };

    const title = pageTitles[location.pathname] ?? "DevTrack";
    const userInitial = user?.fullName?.charAt(0).toUpperCase() ?? "U";

    const handleLogout = async () => {
        setLogoutError("");
        setIsLoggingOut(true);

        try {
            await logout();
            navigate("/login", { replace: true });
        } catch {
            setLogoutError("Unable to log out. Please try again.");
        } finally {
            setIsLoggingOut(false);
        }
    };

    return (
        <header className="header">
            <div className="header-title">
                <h2>{title}</h2>
                <p>Manage your work and stay productive.</p>
                {logoutError && (
                    <p className="auth-error">{logoutError}</p>
                )}
            </div>

            <div className="header-actions">

                <button
                    type="button"
                    className="icon-button"
                    onClick={handleLogout}
                    disabled={isLoggingOut}
                    title="Logout"
                    aria-label="Logout"
                >
                    <LogOut size={19} />
                </button>

                <div className="header-divider" />

                <div className="header-profile">
                    <div className="user-avatar">
                        {userInitial}
                    </div>

                    <span>{user?.fullName ?? "User"}</span>
                </div>
            </div>
        </header>
    );
}

export default Header;