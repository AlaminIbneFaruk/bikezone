import { Outlet } from "react-router-dom";
import SideBar from "../components/Sidebar.jsx";
import Footer from "../components/Footer.jsx";
const DashboardLayout = () => {
  return (
    <>
      <div className="grid grid-cols-12">
        <div className="cols-span-4 w-full bg-black text-white">
          <SideBar />
        </div>
        <div className="cols-span-1"
        ></div>
        <div className="cols-span-7 h-[100vh]">
          <Outlet />
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default DashboardLayout;
