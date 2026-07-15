"use client";

import { useEffect, useState } from "react";
import DashboardIcon from "../icons/DashboardIcon";
import HomeIcon from "../icons/HomeIcon";
import SettingIcon from "../icons/SettingIcon";

const menuData = [
  { id: 1, title: "Dashboard", icon: DashboardIcon },
  { id: 2, title: "Home", icon: HomeIcon },
  { id: 3, title: "Settings", icon: SettingIcon },
];

export default function SidebarLeftMenu() {
  const [active, setActive] = useState(1);
  const [theme, setTheme] = useState("dark");

  useEffect(() => {
    const updateTheme = () => {
      setTheme(
        document.documentElement.classList.contains("dark")
          ? "dark"
          : "light"
      );
    };

    updateTheme();

    const observer = new MutationObserver(updateTheme);

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="sidebar-left flex flex-col gap-3">
      {menuData.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            className={`menu-item ${active === item.id ? "active" : ""}`}
            onClick={() => setActive(item.id)}
          >
            <button className="icon-box">
                        <Icon
  width={18}
  height={18}
  color={"#fff"}
/>
            </button>
          </div>
        );
      })}
    </div>
  );
}