import { useState, useEffect, useRef } from "react";

const Drawer: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);

  const toggleDrawer = () => {
    setIsOpen(!isOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (
      drawerRef.current &&
      !drawerRef.current.contains(event.target as Node)
    ) {
      setIsOpen(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  return (
    <>
      <button
        onClick={toggleDrawer}
        className="absolute top-14 left-4 bg-gray-300"
      >
        {isOpen ? "Close Menu" : "Open Menu"}
      </button>
      <div
        className={`fixed inset-0 bg-gray-800 bg-opacity-50 transition-opacity ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        } ${!isOpen ? "hidden" : ""} z-30`}
        onClick={() => setIsOpen(false)}
      ></div>
      <div
        ref={drawerRef}
        className={`fixed top-0 left-0 w-64 h-full bg-gray-800 text-white transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-40`}
      >
        <div className="flex justify-center p-4">
          <ul>
            <li>
              <a className="block py-2">Home</a>
            </li>
            <li>
              <a className="block py-2">About</a>
            </li>
          </ul>
        </div>
      </div>
    </>
  );
};

export default Drawer;
