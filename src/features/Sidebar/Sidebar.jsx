import Menus from "./components/Menus";
import SidebarHeader from "./components/SidebarHeader";
import menusData from "../../data/menus";

const Sidebar = () => {
  return (
    <aside className="w-[272px] relative z-10 bg-white h-screen sticky top-0 border-l primary-border-color p-6">
      <SidebarHeader />
      <Menus menus={menusData} />
    </aside>
  );
};

export default Sidebar;
