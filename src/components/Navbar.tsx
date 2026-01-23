"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion } from "framer-motion";

const navItems = [
    { name: "About", href: "/" },
    { name: "Project", href: "/projects" },
    { name: "Experience", href: "/experience" },
    { name: "Awards", href: "/awards" },
    { name: "Activity", href: "/activities" },
    { name: "Contact", href: "/contact" },
];

export function Navbar() {
    const pathname = usePathname();

    return (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-full max-w-fit px-4">
            <nav className="glass-panel rounded-full px-8 py-4 flex items-center gap-8">
                {navItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "relative text-base font-medium transition-colors hover:text-white",
                                isActive ? "text-white" : "text-slate-300"
                            )}
                        >
                            {item.name}
                            {isActive && (
                                <motion.div
                                    layoutId="nav-pill"
                                    className="absolute -bottom-1 left-0 w-full h-0.5 bg-blue-400 rounded-full"
                                    initial={false}
                                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                                />
                            )}
                        </Link>
                    )
                })}
                {/* Admin Link (Subtle) */}
                <Link
                    href="/admin"
                    className="ml-4 text-xs text-slate-600 hover:text-slate-400 transition-colors"
                >
                    ●
                </Link>
            </nav>
        </div>
    );
}
