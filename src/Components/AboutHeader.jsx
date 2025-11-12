import { React, useState } from "react";
import logo from "../assets/Images/di.png";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";
import { Link } from "react-router-dom";
import { IoMenu, IoClose } from "react-icons/io5";
import { IoMdArrowDropdown } from "react-icons/io";

const menuLinks = [
  {
    title: "About Us",
    link: "/About-Us",
    items: [
      { label: "Pricing", link: "/About-Us/Pricing" },
      { label: "Contact Us", link: "/About-Us/Contact-Us" },
    ],
  },
  {
    title: "Sustainability",
    link: "/About-Us/Sustainability",
    items: [
      { label: "Human Rights", link: "/About-Us/Sustainability/Human-Rights" },
      { label: "Social Impact", link: "/About-Us/Sustainability/Social-Impact" },
      { label: "Cyber Security", link: "/About-Us/Sustainability/Cyber-Security" },
      { label: "Environment", link: "/About-Us/Sustainability/Enviorment" },
      { label: "Business", link: "/About-Us/Sustainability/Business" },
    ],
  },
];

const Dropdown = ({ title, link, items }) => (
  <Menu as="div" className="relative">
    <div className="flex items-center">
      {/* Main link */}
      <Link
        to={link}
        className="font-bold text-black hover:text-blue-700 border-b-2 border-transparent hover:border-blue-700 py-2 mx-2"
      >
        {title}
      </Link>

      {/* Dropdown arrow */}
      {items && items.length > 0 && (
        <MenuButton className="ml-1 flex items-center cursor-pointer text-black">
          <IoMdArrowDropdown className="w-4 h-4" />
        </MenuButton>
      )}
    </div>

    {/* Dropdown items */}
    {items && items.length > 0 && (
      <MenuItems className="absolute left-0 mt-2 w-48 origin-top-left rounded-lg bg-white shadow-lg border border-gray-100 focus:outline-none transition ease-out duration-200 data-[closed]:opacity-0 data-[closed]:scale-95">
        {items.map((item, i) => (
          <MenuItem key={i}>
            {({ active }) => (
              <Link
                to={item.link}
                className={`block px-4 py-2 text-sm font-medium rounded-md ${
                  active ? "bg-blue-700 text-white" : "text-gray-600"
                }`}
              >
                {item.label}
              </Link>
            )}
          </MenuItem>
        ))}
      </MenuItems>
    )}
  </Menu>
);

const AboutHeader = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="flex justify-between md:justify-start gap-x-2 px-6 py-4 bg-white shadow-lg sticky top-0 z-50">
      {/* Logo */}
      <Link to="/">
        <img src={logo} alt="Logo" className="h-12" />
      </Link>

      {/* Desktop Navigation */}
      <nav className="hidden md:flex space-x-4">
        {menuLinks.map((menu, i) => (
          <Dropdown key={i} title={menu.title} link={menu.link} items={menu.items} />
        ))}
      </nav>

      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(true)}
        className="md:hidden text-gray-700 text-3xl hover:text-blue-700"
      >
        <IoMenu />
      </button>

      {/* Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 transition-opacity duration-300"
          onClick={() => setIsOpen(false)}
        ></div>
      )}

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 right-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-500 ease-[cubic-bezier(0.4,0,0.2,1)] ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold">Menu</h2>
          <button
            onClick={() => setIsOpen(false)}
            className="text-gray-700 text-3xl hover:text-blue-700"
          >
            <IoClose />
          </button>
        </div>

        <div className="flex flex-col p-4 space-y-4">
          {menuLinks.map((menu, i) => (
            <div key={i}>
              <Link
                to={menu.link}
                onClick={() => setIsOpen(false)}
                className="font-semibold text-gray-800 block mb-1"
              >
                {menu.title}
              </Link>
              <ul className="ml-2 space-y-1">
                {menu.items.map((item, idx) => (
                  <li key={idx}>
                    <Link
                      to={item.link}
                      onClick={() => setIsOpen(false)}
                      className="block text-gray-600 hover:text-blue-700 hover:bg-blue-50 rounded-md px-2 py-1 text-sm transition"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </header>
  );
};

export default AboutHeader;
