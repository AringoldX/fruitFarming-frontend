'use client';

import Image from "next/image";
import Link from "next/link";
import React, {useState, useEffect} from "react";
// import { scopeList } from "@/utils/context";

interface ScopeProps{
  imgSrc: string;
  type: string;
  scope: number;
  url: string;
}

const Scope:React.FC<ScopeProps> = ({imgSrc, type, scope, url}) => {
  return (
    <div className="flex items-center">
      <div
        className="flex  w-full text-white h-9 bg-cover bg-center items-center justify-end"
        style={{
          backgroundImage: `url(${imgSrc})`,
          backgroundSize: "120px",
          width:'120px'
        }}
      >
        <div className="flex flex-row mr-2 gap-3">
          {
            type == 'coinScope' ?
              <Link href={url}>
                <Image id={type} src={'/coin.png'} alt={'scope'} width={20} height={20} className="relative mr-[30px] animate-ping " />
              </Link> :''
          }
          <p className="text-sm text-center px-2 -ml-3">
            <span className="">{scope}</span>
          </p>
          <Link href={url}>
            <Image id={type} src={'/scope/Add.png'} alt={'scope'} width={20} height={20} className="relative" />
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Scope;