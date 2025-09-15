import { useState } from "react";
import { Home, Calendar, FileText, BarChart3, Users, ChevronLeft, ChevronRight, LogOut } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function SideBar() {
    const [isCollapsed, setIsCollapsed] = useState(false);
    const location = useLocation();

    const menuItems = [
        { icon: Home, label: "Home", path: "/admin/dashboard" },
        { icon: Calendar, label: "Events", path: "/admin/events" },
        { icon: FileText, label: "Manage forms", path: "/admin/forms" },
        { icon: BarChart3, label: "Manage evaluation", path: "/admin/evaluation" },
        { icon: Users, label: "Assign jury", path: "/admin/jury" },
        { icon: BarChart3, label: "Analytics", path: "/admin/analytics" },
        { icon: LogOut, label: "Logout", path: "/logout", isLogout: true },
    ];

    const analyticsSub = [
        { label: 'Registrations', path: '/admin/analytics/registrations' },
        { label: 'Results', path: '/admin/analytics/results' },
        { label: 'Leaderboard', path: '/admin/analytics/leaderboard' },
        { label: 'Add next round', path: '/admin/analytics/add-next-round' },
        { label: 'Collect feedback', path: '/admin/analytics/collect-feedback' },
    ];

    return (
        // Border 2.5px solid #31383F
        <aside className={`${isCollapsed ? 'w-20' : 'w-68'} bg-[var(--color-primary)] border-r min-h-[88vh] transition-all duration-300 relative m-5 rounded-lg shadow-lg border border-[var(--color-border)]`}>
            {/* Toggle button */}
            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="absolute -right-3 top-3 bg-[var(--color-button-primary)] border border-gray-200 rounded-full p-1 shadow-md hover:shadow-lg transition-shadow"
            >
                {isCollapsed ? (
                    <ChevronRight className="h-6 w-6 text-white" />
                ) : (
                    <ChevronLeft className="h-6 w-6 text-white" />
                )}
            </button>

            {/* Menu items */}
            <nav className="p-4 mt-12 flex flex-col justify-between h-full">
                <ul className="space-y-2">
                    {menuItems.filter(item => !item.isLogout).map((item, index) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;

                        return (
                            <li key={index}>
                                <Link
                                    to={item.path}
                                    className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors font-bold ${isActive
                                        ? 'bg-[var(--color-button-primary)] text-[var(--color-text-primary)]'
                                        : 'text-[var(--color-text-primary)] hover:bg-gray-100 hover:text-gray-800'
                                        }`}
                                >
                                    <Icon className="h-5 w-5 flex-shrink-0" />
                                    {!isCollapsed && (
                                        <span className="font-medium">{item.label}</span>
                                    )}
                                </Link>
                            </li>
                        );
                    })}
                    {/* Analytics sub-links */}
                    {location.pathname.startsWith('/admin/analytics') && !isCollapsed && (
                        <div className="mt-2 ml-6 space-y-1">
                            {analyticsSub.map((s, i) => {
                                const active = location.pathname === s.path;
                                return (
                                    <Link key={i} to={s.path} className={`block px-3 py-2 rounded-md text-sm font-medium ${active ? 'bg-[var(--color-button-primary)] text-[var(--color-text-primary)]' : 'text-[var(--color-text-primary)] hover:bg-white/5'}`}>
                                        {s.label}
                                    </Link>
                                );
                            })}
                        </div>
                    )}
                </ul>

                {/* Logout item at bottom */}
                <div className="mt-auto pb-12">
                    {menuItems.filter(item => item.isLogout).map((item, index) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;

                        return (
                            <Link
                                key={index}
                                to={item.path}
                                className={`flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors bg-[var(--color-button-primary)] text-[var(--color-text-primary)] font-bold ${isActive
                                    ? 'bg-gray-100 text-[gray-800]'
                                    : 'text-[var(--color-text-primary)] hover:bg-gray-100 hover:text-gray-800'
                                    }`}
                            >
                                <Icon className="h-5 w-5 flex-shrink-0 transform scale-x-[-1]" />
                                {!isCollapsed && (
                                    <span className="font-medium">{item.label}</span>
                                )}
                            </Link>
                        );
                    })}
                </div>
            </nav>
        </aside>
    );
}
