"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import logo from "@/assets/logo/logo.png";
import SunIcon from "../icons/SunIcon";
import MoonIcon from "../icons/MoonIcon";

const Header = () => {
const [theme, setTheme] = useState("dark");

useEffect(() => {
  const savedTheme = localStorage.getItem("theme");

  const currentTheme = savedTheme || "dark";

  setTheme(currentTheme);

  document.documentElement.classList.remove("light", "dark");
  document.documentElement.classList.add(currentTheme);

  if (!savedTheme) {
    localStorage.setItem("theme", "dark");
  }
}, []);

  const changeTheme = (mode) => {
    setTheme(mode);
    localStorage.setItem("theme", mode);

    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(mode);
  };

  return (
    <header className="flex items-center justify-between w-full py-[10px]">
      <Link href="/">
        <img
          src={logo.src}
          alt="logo"
          className="w-[150px] rounded-xl bg-[#000] dark:bg-trasparent  dark:border-gray-700 transition-all duration-300"
        />
      </Link>

      <div className="flex items-center gap-2 rounded-full px-5 py-2 bg-[#000] dark:bg-white/10 border border-gray-200 dark:border-gray-700 backdrop-blur-md transition-all duration-300">
        <button
          onClick={() => changeTheme("light")}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
            theme === "light"
              ? "bg-red-600 text-white"
              : "hover:bg-gray-200  dark:hover:bg-white/10"
          }`}
        >
          <SunIcon
            width={18}
            height={18}
            color={theme === "light" ? "#fff" : "#888"}
          />
        </button>

        <button
          onClick={() => changeTheme("dark")}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
            theme === "dark"
              ? "bg-red-600 text-white"
              : "hover:bg-gray-200 dark:hover:bg-white/10"
          }`}
        >
          <MoonIcon
            width={18}
            height={18}
            color={theme === "dark" ? "#fff" : "#888"}
          />
        </button>
      </div>
    </header>
  );
};

export default Header;