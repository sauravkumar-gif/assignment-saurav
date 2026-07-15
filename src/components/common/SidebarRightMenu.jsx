

import { useState } from "react";
import DashboardIcon from "../icons/DashboardIcon";
import HomeIcon from "../icons/HomeIcon";
import SettingIcon from "../icons/SettingIcon";
import ChatIcon from "../icons/ChatIcon";
import ProductIcon from "../icons/ProductIcon";
import UserIcon from "../icons/UserIcon";

const menuData = [
  {
    id: 1,
    title: "Messages",
    icon: ChatIcon,
  },
  {
    id: 2,
    title: "Products",
    icon: ProductIcon,
  },
  {
    id: 3,
    title: "User",
    icon: UserIcon,
  },
];

export default function SidebarRightMenu() {
  const [active, setActive] = useState(1);

  return (
    <div className="sidebar-right flex flex-col gap-3">

      {menuData.map((item) => {
        const Icon = item.icon;

        return (
          <div
            key={item.id}
            className={`menu-item flex gap-3 ${active === item.id ? "active" : ""}`}
            onClick={() => setActive(item.id)}
          >
            <button className="icon-box bg-[#000]">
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