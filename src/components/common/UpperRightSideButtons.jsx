"use client";

import { useEffect, useState } from "react";
import DownloadIcon from "../icons/DownloadIcon";
import ShareIcon from "../icons/ShareIcon";
import CorrectIcon from "../icons/CorrectIcon";

const menuData = [
  { id: 1, icon: DownloadIcon },
  { id: 2, icon: ShareIcon },
  { id: 3, icon: CorrectIcon },
];

export default function UpperRightSideButtons() {
  const [active, setActive] = useState(1);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const updateTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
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
    <div className="sidebar-upper-right flex items-center justify-end gap-3">
      {menuData.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            className={`menu-item flex gap-3 ${
              active === item.id ? "active" : ""
            }`}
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