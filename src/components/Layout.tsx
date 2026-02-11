import { useState } from "react";
import { Outlet, NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  ArrowRightLeft,
  LogOut,
  Box,
  Menu, // ไอคอน Hamburger
  X,
  FilePlus, // ไอคอนกากบาท (ปิดเมนู)
} from "lucide-react";

export default function Layout() {
  const navigate = useNavigate();
  const [isSidebarOpen, setIsSidebarOpen] = useState(false); // State สำหรับเปิด/ปิดเมนู

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  // ฟังก์ชันปิดเมนู (ใช้ตอนกด Link ในมือถือ)
  const closeSidebar = () => setIsSidebarOpen(false);

  const menuItems = [
    {
      path: "/dashboard",
      label: "Dashboard",
      icon: <LayoutDashboard size={20} />,
    },
    { path: "/items", label: "Inventory Items", icon: <Package size={20} /> },
    { path: '/request', label: 'New Request', icon: <FilePlus size={20} /> },
    {
      path: "/transactions",
      label: "Transactions",
      icon: <ArrowRightLeft size={20} />,
    },
  ];

  return (
    <div className="flex h-screen bg-gray-100 overflow-hidden">
      {/* 1. Mobile Header (แสดงเฉพาะตอนจอมือถือ) */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-16 bg-white shadow-sm flex items-center justify-between px-4 z-20">
        <div className="flex items-center gap-2 font-bold text-gray-800">
          <Box className="text-blue-600" /> Store It
        </div>
        <button
          onClick={() => setIsSidebarOpen(true)}
          className="p-2 hover:bg-gray-100 rounded-lg text-gray-600"
        >
          <Menu size={24} />
        </button>
      </div>

      {/* 2. Overlay (ฉากหลังสีดำจางๆ ตอนเปิดเมนูในมือถือ) */}
      {isSidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={closeSidebar} // กดที่ว่างๆ เพื่อปิดเมนู
        />
      )}

      {/* 3. Sidebar (ปรับให้รองรับทั้ง Mobile & Desktop) */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-40 w-64 bg-white shadow-xl transform transition-transform duration-300 ease-in-out
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"} // มือถือ: เลื่อนเข้า/ออก
          md:relative md:translate-x-0 md:shadow-none // Desktop: แสดงตลอดเวลา
          flex flex-col
        `}
      >
        {/* Header ของ Sidebar */}
        <div className="h-16 flex items-center justify-between px-6 border-b">
          <div className="flex items-center gap-3">
            <div className="bg-blue-600 p-2 rounded-lg text-white">
              <Box size={24} />
            </div>
            <span className="text-xl font-bold text-gray-800">Store It</span>
          </div>
          {/* ปุ่มปิด (X) แสดงเฉพาะในมือถือ */}
          <button
            onClick={closeSidebar}
            className="md:hidden text-gray-500 hover:text-red-500"
          >
            <X size={24} />
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-4 space-y-2 overflow-y-auto">
          {menuItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={closeSidebar} // กดแล้วปิดเมนู (User Experience ที่ดีในมือถือ)
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                  isActive
                    ? "bg-blue-50 text-blue-600 font-medium"
                    : "text-gray-600 hover:bg-gray-50 hover:text-gray-900"
                }`
              }
            >
              {item.icon}
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Logout Button */}
        <div className="p-4 border-t">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-3 w-full text-red-600 hover:bg-red-50 rounded-lg transition-colors"
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </aside>

      {/* 4. Main Content Area */}
      <main className="flex-1 overflow-auto pt-16 md:pt-0">
        {/* pt-16 ในมือถือ เพื่อเว้นที่ให้ Mobile Header */}
        <div className="p-6 md:p-2">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
