import React, { useState } from 'react';
import Image from 'next/image';

type typeList = {
  value: string,
  imgSrc: string
}
interface selectTools {
  selectedTools: Function;
  options:typeList[];
}

const Cans:React.FC<selectTools> = ({selectedTools, options}) => {
  
  const [selected, setSelected] = useState(options[0]);
  const [isOpen, setIsOpen] = useState(false);

  const handleSelect = (option:any) => {
    selectedTools(option.value);
    setSelected(option);
    setTimeout(() => {
      setIsOpen(false);
    }, 250);
  };
  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative inline-block z-10">
      <button
        className="w-full text-gray-700 rounded flex items-center justify-between"
        onClick={toggleDropdown}
      >
        <Image
          src={selected.imgSrc}
          alt=""
          className="w-[50px] h-auto sm:w-[60px] md:w-[70px] lg:w-[80px] xl:w-[90px]"
          width={100}
          height={100}
        />
      </button>
      {isOpen && (
        <ul className="absolute left-0 -mt-[2px] right-0 bg-blue-300 rounded shadow-lg z-50 animate-fade-down">
          {options.map((option) => (
            <li
              key={option.value}
              className="flex items-center cursor-pointer"
              onClick={() => handleSelect(option)}
            >
              <Image
                src={option.imgSrc}
                alt=""
                className="w-[50px] h-auto sm:w-[60px] md:w-[70px] lg:w-[80px] xl:w-[90px]"
                width={100}
                height={100}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Cans;
