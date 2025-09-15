import { Bell, ChevronDown } from "lucide-react";

export default function Header() {
    return (
        <header className="bg-[var(--color-primary)] text-[var(--color-text-primary)] px-6 py-4 flex justify-between items-center shadow-sm">
            <div>
                <h1 className="text-xl font-bold text-[var(--color-text-primary)]">Event management system</h1>
            </div>
            <div className="flex items-center space-x-4">
                <Bell className="h-5 w-5 text-[var(--color-text-primary)]" />
                <div className="flex items-center space-x-2 cursor-pointer">
                    <span className="text-[var(--color-text-primary)] font-semibold">Cyril</span>
                </div>
                <div>
                    <img src="/profile.jpg" alt="Profile" className="h-8 w-8 rounded-full object-cover" />
                </div>
            </div>
        </header>
    );
}