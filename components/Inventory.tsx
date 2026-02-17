"use client";

import React, { useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import { InventoryCard } from "./card";
import { fetchInventoryData } from "@/pages/api/api";

const Inventory = () => {
  const [tokenData, setTokenData] = useState<string>("");
  const [plotLength, setPlotLength] = useState(0);
  const [scope, setScope] = useState<string[]>(['0','0','0','0','0','0', '0'])
  useEffect(() => {
    async function loadData() {
      try {
        const data = await fetchInventoryData("all");
        setTokenData(data.userTokens);
        setPlotLength(data.plotResult.length);
        setScope(prevState => {
          const updatedScope = [...prevState]; // Copy of the current state
          data.fruitResult.forEach((fruit:any) => {
            switch (fruit.fruit) {
              case "apple":
                updatedScope[1] = fruit.scope
                break;
              case "strawberry":
                updatedScope[0] = fruit.scope
                break;
              case "pear":
                updatedScope[2] = fruit.scope
                break;
            }
          })
          data.waterResult.forEach((cans:any) => {
            switch (cans.cans) {
              case "1":
                updatedScope[3] = cans.scope
                break;
              case "2":
                updatedScope[4] = cans.scope
                break;
              case "3":
                updatedScope[5] = cans.scope
                break;
            }
          })
          updatedScope[6] = data.userTokens.toString();
          return updatedScope; // Return the new state
        })
      } catch (error) {
        console.log("Error loading data:", error);
      }
    }
    loadData();
  }, []);
  return (
    <div className="bg-[#D7E9B6] flex flex-col w-full h-full">
      {/* <Header /> */}
      <InventoryCard
        scope={scope}
        tokenData={tokenData}
        plotLength = {plotLength}
      />
      <div className="flex w-full fixed bottom-0 left-0">
        <Footer />
      </div>
    </div>
  );
};

export default Inventory;
