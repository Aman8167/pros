import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  FaMicrophoneAlt,
  FaChartPie,
  FaPhoneAlt,
  FaChartLine,
  FaBoxes,
  FaBox,
  FaCog,
  FaSignOutAlt,
  FaChevronLeft,
  FaChevronRight
} from 'react-icons/fa';

const Sidebar = ({ sidebarOpen, setSidebarOpen }) => {

  const menuItems = [
    { path: '/dashboard', icon: FaChartPie, label: 'Dashboard' },
    { path: '/calls', icon: FaPhoneAlt, label: 'Call Logs' },
    { path: '/summary', icon: FaChartLine, label: 'Summary' },
    { path: '/inventory', icon: FaBoxes, label: 'Inventory' },
    { path: '/products', icon: FaBox, label: 'Products' },
  ];

  return (
    <div
      className={`fixed left-0 top-0 h-full
        
        bg-gradient-to-b from-slate-100 via-gray-50 to-slate-200
        
        border-r border-gray-300
        
        text-gray-800
        transition-all duration-300 ease-in-out
        z-50 shadow-lg
        
        ${sidebarOpen ? 'w-64' : 'w-20'}
      `}
    >

      {/* Logo */}
      <div className="flex items-center justify-between h-16 px-4 border-b border-gray-300">

        <div className="flex items-center gap-3">

          <div className="min-w-[40px] min-h-[40px] flex items-center justify-center bg-gradient-to-r from-indigo-500 to-purple-600 rounded-xl shadow-md">
            <FaMicrophoneAlt className="text-white text-lg" />
          </div>

          {sidebarOpen && (
            <div className="whitespace-nowrap">
              <h1 className="font-semibold text-gray-800 text-lg">
                AI Voice Agent
              </h1>
              <p className="text-xs text-gray-500">
                Client Dashboard
              </p>
            </div>
          )}

        </div>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="min-w-[36px] min-h-[36px] flex items-center justify-center rounded-lg hover:bg-gray-200 transition"
        >
          {sidebarOpen ? <FaChevronLeft /> : <FaChevronRight />}
        </button>

      </div>


      {/* Menu */}
      <div className="p-3 flex flex-col gap-2">

        {menuItems.map((item) => {

          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              style={{ textDecoration: "none" }}

              className={({ isActive }) =>
                `flex items-center 
                
                ${sidebarOpen ? 'justify-start px-3' : 'justify-center'}
                
                h-12 rounded-xl
                
                transition-all duration-200
                
                ${isActive
                  ? 'bg-white shadow-sm border border-gray-200'
                  : 'hover:bg-white hover:shadow-sm'
                }
                `
              }
            >

              {/* Icon container fixed size */}
              <div className="
                w-10 h-10
                min-w-[40px]
                min-h-[40px]
                
                flex items-center justify-center
                
                rounded-lg
                
                bg-gradient-to-b from-gray-200 to-gray-300
                
                shadow-sm
              ">
                <Icon className="text-gray-700 text-lg" />
              </div>

              {/* Text */}
              {sidebarOpen && (
                <span className="ml-3 font-medium text-gray-700 whitespace-nowrap">
                  {item.label}
                </span>
              )}

            </NavLink>
          );

        })}

      </div>


      {/* Bottom */}
      <div className="absolute bottom-0 left-0 right-0 p-3 border-t border-gray-300 flex flex-col gap-2">


        {/* Settings */}
        <div className={`
          flex items-center
          ${sidebarOpen ? 'justify-start px-3' : 'justify-center'}
          h-12 rounded-xl hover:bg-white hover:shadow-sm cursor-pointer
        `}>

          <div className="w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center bg-gradient-to-b from-gray-200 to-gray-300 rounded-lg shadow-sm">
            <FaCog className="text-gray-700 text-lg" />
          </div>

          {sidebarOpen && (
            <span className="ml-3 font-medium text-gray-700">
              Settings
            </span>
          )}

        </div>


        {/* Logout */}
        <div className={`
          flex items-center
          ${sidebarOpen ? 'justify-start px-3' : 'justify-center'}
          h-12 rounded-xl hover:bg-red-50 cursor-pointer transition
        `}>

          <div className="w-10 h-10 min-w-[40px] min-h-[40px] flex items-center justify-center bg-gradient-to-b from-gray-200 to-gray-300 rounded-lg shadow-sm">
            <FaSignOutAlt className="text-gray-700 text-lg" />
          </div>

          {sidebarOpen && (
            <span className="ml-3 font-medium text-gray-700">
              Logout
            </span>
          )}

        </div>

      </div>

    </div>
  );
};

export default Sidebar;