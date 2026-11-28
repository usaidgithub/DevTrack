
import { Bell, Search } from "lucide-react";
import { useLocation } from "react-router-dom";

import { useAuth } from "../../contexts/AuthContext";

function Header() {
    const location = useLocation();
    const { user } = useAuth();

    const pageTitles: Record<string, string> = {
        "/": "Dashboard",
        "/projects": "Projects",
        "/tasks": "My Tasks",
    };

    const title = pageTitles[location.pathname] ?? "DevTrack";

    const userInitial = user?.fullName?.charAt(0).toUpperCase() ?? "U";

    return (
        <header className="header">
            <div className="header-title">
                <h2>{title}</h2>
                <p>Manage your work and stay productive.</p>
            </div>

            <div className="header-actions">
                <button
                    type="button"
                    className="icon-button"
                    aria-label="Search"
                >
                    <Search size={19} />
                </button>

                <button
                    type="button"
                    className="icon-button"
                    aria-label="Notifications"
                >
                    <Bell size={19} />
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
