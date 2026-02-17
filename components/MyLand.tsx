'use client';

import React, {useState, useEffect} from "react";
import Header from "./Header";
import Footer from "./Footer";
import { MyLandCard } from "./card";
import { fetchInventoryData } from "@/pages/api/api";

type myLandType = {
  land: string;
  title: string;
  id: string;
  owned: boolean;
}

let myLand = [
  { land: "land-1.png", title: "Plots 1", id: "1", owned: false },
  { land: "land-2.png", title: "Plots 2", id: "2", owned: false },
  { land: "land-3.png", title: "Plots 3", id: "3", owned: false },
];
const MyLand = () => {

  const [isowned, setIsOwned] = useState<myLandType[]>(myLand);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchInventoryData("plot");
        setIsOwned(prevState => {
          const updatedIsOwned = prevState.map(land => {
            if (data.result.includes(land.id)) {
              return { ...land, owned: true };
            }
            return land;
          });
          return updatedIsOwned;
        });
      } catch (error) {
        console.log("Error loading data:", error);
      }
    }
    loadData();
  }, []);
  return (
    <div className="bg-[#D7E9B6] flex flex-col w-full h-full">
        {/* <Header /> */}
        <MyLandCard myLand = {isowned} />
        <div className="flex w-full fixed z-50 bottom-0 left-0">
          <Footer />
        </div>
    </div>
  )
}

export default MyLand