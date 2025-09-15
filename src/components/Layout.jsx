import Header from '../components/Header';
import SideBar from '../components/SideBar';

export default function Layout({ children }) {
    return (
        <div className="min-h-screen bg-gray-50">
            <Header />
            <div className="flex">
                <SideBar />
                <main className="flex-1">
                    {children}
                </main>
            </div>
        </div>
    );
}
