
import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Columns3 } from "lucide-react";

import {
    Layers3,
    LayoutDashboard,
    FolderKanban,
    ListTodo,
    Settings,
    LogOut,
} from "lucide-react";

import { useAuth } from "../../contexts/AuthContext";

const navigation = [
    {
        name: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
    },
    {
        name: "Projects",
        path: "/projects",
        icon: FolderKanban,
    },
    {
        name: "Kanban Board",
        path: "/kanban",
        icon: Columns3,
    },
    {
        name: "My Tasks",
        path: "/tasks",
        icon: ListTodo,
    },
];

function Sidebar() {
    const { user, logout } = useAuth();

    const navigate = useNavigate();

    const [isLoggingOut, setIsLoggingOut] = useState(false);
    const [logoutError, setLogoutError] = useState("");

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

    const userInitial = user?.fullName?.charAt(0).toUpperCase() ?? "U";

    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <div className="brand-icon">
                    <Layers3 size={22} />
                </div>
                <span>DevTrack</span>
            </div>

            <div className="sidebar-section">
                <p className="sidebar-label">WORKSPACE</p>

                <nav className="sidebar-navigation">
                    {navigation.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                end={item.path === "/"}
                                className={({ isActive }) =>
                                    `nav-link ${isActive ? "active" : ""}`
                                }
                            >
                                <Icon size={19} />
                                <span>{item.name}</span>
                            </NavLink>
                        );
                    })}
                </nav>
            </div>

            <div className="sidebar-bottom">
                <p className="sidebar-label">PREFERENCES</p>

                <button
                    type="button"
                    className="nav-link settings-link"
                >
                    <Settings size={19} />
                    <span>Settings</span>
                </button>

                <div className="sidebar-footer">
                    <div className="user-avatar">
                        {userInitial}
                    </div>

                    <div className="user-info">
                        <span className="user-name">
                            {user?.fullName ?? "User"}
                        </span>

                        <span className="user-role">
                            {user?.email ?? ""}
                        </span>
                    </div>

                    <button
                        type="button"
                        className="logout-button"
                        onClick={handleLogout}
                        disabled={isLoggingOut}
                        title="Logout"
                        aria-label="Logout"
                    >
                        <LogOut size={18} />
                    </button>
                </div>

                {logoutError && (
                    <p className="auth-error">
                        {logoutError}
                    </p>
                )}
            </div>
        </aside>
    );
}

export default Sidebar;
