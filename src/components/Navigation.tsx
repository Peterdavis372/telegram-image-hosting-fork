import { useEffect, useState } from "react";
import { NavLink, Link } from "react-router-dom";
import { Plus, KeyRound, Terminal, HelpCircle, LogOut, Moon, Sun } from "lucide-react";
import type { User } from "../types";

interface NavigationProps {
  user?: User | null;
  onLogout?: () => void;
}

const navItems = [
  { label: "Upload", icon: Plus, path: "/" },
  { label: "Admin", icon: KeyRound, path: "/admin" },
  { label: "API", icon: Terminal, path: "/docs" },
  { label: "About", icon: HelpCircle, path: "/about" },
];

function readTheme() {
  try {
    return localStorage.getItem("theme");
  } catch {
    return null;
  }
}

export function Navigation({ user, onLogout }: NavigationProps) {
  const [dark, setDark] = useState(() => {
    const saved = readTheme();
    return saved ? saved === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  const toggle = () => {
    try {
      localStorage.setItem("theme", dark ? "light" : "dark");
    } catch {
      /* storage unavailable */
    }
    setDark(!dark);
  };

  const themeButton = (
    <button onClick={toggle} aria-label="Toggle colour theme" className="p-2 rounded-md border border-gray-200 dark:border-gray-700">
      {dark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
    </button>
  );
  const logoutButton = user && (
    <button onClick={onLogout} aria-label="Log out" className="p-2 rounded-md border border-gray-200 dark:border-gray-700">
      <LogOut className="w-4 h-4" />
    </button>
  );
  const brand = (
    <Link to="/" className="font-bold text-lg tracking-tight">
      tanjironouta<span className="text-indigo-500">_</span>
    </Link>
  );

  return (
    <>
      <header className="md:hidden sticky top-0 z-40 flex items-center justify-between px-4 h-14 bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        {brand}
        <div className="flex gap-2">{themeButton}{logoutButton}</div>
      </header>

      <nav className="fixed z-40 inset-x-0 bottom-0 md:inset-y-0 md:right-auto md:w-56 flex md:flex-col bg-white dark:bg-gray-800 border-t md:border-t-0 md:border-r border-gray-200 dark:border-gray-700 md:p-5 md:gap-8">
        <div className="hidden md:block">{brand}</div>
        <div className="flex flex-1 md:flex-none md:flex-col md:gap-1">
          {navItems.map(({ label, icon: Icon, path }) => (
            <NavLink
              key={path}
              to={path}
              end={path === "/"}
              className={({ isActive }) =>
                `flex flex-1 flex-col md:flex-row items-center gap-1 md:gap-3 py-3 md:px-3 md:py-2 md:rounded-md text-xs md:text-sm font-medium ${
                  isActive ? "text-indigo-700 dark:text-indigo-300 md:bg-indigo-50 md:dark:bg-gray-700" : "text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white"
                }`
              }
            >
              <Icon className="w-4 h-4" />
              {label}
            </NavLink>
          ))}
        </div>
        <div className="hidden md:flex md:mt-auto gap-2">{themeButton}{logoutButton}</div>
      </nav>
    </>
  );
}
