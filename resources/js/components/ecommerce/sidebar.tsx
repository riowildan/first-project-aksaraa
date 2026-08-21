import { Map, BarChart3, Layers, Settings, LogOut, Mountain } from "lucide-react";
import { Link, usePage } from "@inertiajs/react";
const menus = [
    {
        icon: <Map size={22} />,
        text: "Dashboard",
        href: "/seller/dashboard",
    },
    {
        icon: <BarChart3 size={22} />,
        text: "Produk",
        href: "/seller/products",
    },
    {
        icon: <Layers size={22} />,
        text: "Riwayat",
        href: "/seller/orders",
    },
    {
        icon: <Settings size={22} />,
        text: "Pengaturan",
        href: "/seller/settings",
    },
];

export default function Sidebar() {
    const { url } = usePage();
    
    return (
        <aside
            className="
                group fixed left-5 top-5 z-[9999]
                h-[93vh] w-[84px] hover:w-[285px]
                overflow-hidden rounded-[32px]
                border border-gray-800
                bg-gray-950/95 text-white
                shadow-[0_10px_50px_rgba(249,115,22,0.1)]
                backdrop-blur-2xl
                transition-all duration-500 ease-in-out
            "
        >
            <div className="flex h-full flex-col px-3 py-5">

                {/* Logo */}
                <div className="mb-5 flex items-center">
                    <div
                        className="
                            flex h-[60px] min-w-[60px] ml-0.5
                            items-center justify-center
                            rounded-2xl
                            bg-gradient-to-br from-orange-500 to-orange-700
                            p-1 shadow-lg shadow-orange-500/20
                        "
                    >
                        <Mountain className="text-white h-7 w-7" />
                    </div>

                    <div
                        className="
                            ml-4
                            opacity-0
                            transition-all duration-300
                            group-hover:opacity-100
                        "
                    >
                        <h1
                            className="
                                leading-none
                                text-[28px]
                                font-black
                                tracking-tight
                                text-white
                            "
                        >
                            AKSARA
                        </h1>

                        <p
                            className="
                                mt-1
                                max-w-[175px]
                                text-[10px]
                                font-bold
                                uppercase
                                tracking-widest
                                text-orange-500
                            "
                        >
                            Adventure
                        </p>
                    </div>
                </div>

                {/* Menu */}
                <nav className="flex flex-1 flex-col gap-4 mt-4">
                    {menus.map((item) => {
                        const isActive = url ? url.startsWith(item.href) : false;
                        return (
                            <Link
                                key={item.text}
                                href={item.href}
                                className={`
                                    flex h-14 w-full items-center rounded-2xl
                                    transition-all duration-300
                                    ${
                                        isActive
                                            ? "bg-orange-500 text-white shadow-lg shadow-orange-500/20"
                                            : "text-gray-400 hover:bg-gray-800 hover:text-white"
                                    }
                                `}
                            >
                                <div className="flex h-14 min-w-[60px] items-center justify-center">
                                    {item.icon}
                                </div>

                                <span
                                    className="
                                        ml-3 whitespace-nowrap text-sm font-semibold
                                        opacity-0 transition-all duration-300
                                        group-hover:opacity-100
                                    "
                                >
                                    {item.text}
                                </span>
                            </Link>
                        );
                    })}
                </nav>

                {/* Logout */}
                <Link
                    href="/logout"
                    method="post"
                    as="button"
                    className="
                        flex h-14 w-full items-center rounded-2xl
                        text-red-400
                        transition-all duration-300
                        hover:bg-red-500/10 hover:text-red-500
                    "
                >
                    <div className="flex h-14 min-w-[60px] items-center justify-center">
                        <LogOut size={22} />
                    </div>

                    <span
                        className="
                            ml-3 whitespace-nowrap text-sm font-semibold
                            opacity-0 transition-all duration-300
                            group-hover:opacity-100
                        "
                    >
                        Logout
                    </span>
                </Link>
            </div>
        </aside>
    );
}