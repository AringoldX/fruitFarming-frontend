'use client';

import React, {useState, useEffect} from "react";
import Header from "@/components/Header";
import OptionBtn from "@/components/OptionBtn";
import Footer from "@/components/Footer";
import { OtherCard } from "../card";
import { fetchBuy } from "@/pages/api/api";
import { toast } from "react-toastify";
import { fetchInventoryData } from "@/pages/api/api";
interface OthersProps {
  id: string
}
let once = false;
const Others:React.FC<OthersProps> = ({id}) => {
  const [tokenScope, setTokenScope] = useState<number>(0);
  const [isowned, setIsOwned] = useState<boolean[]>([false, false, false]);
  useEffect(() => {
    async function loadData() {
      try {
        if (!once) {
          const data = await fetchInventoryData("all");
          setTokenScope(Number(data.userTokens));
          const plotData = await fetchInventoryData("plot");
          setIsOwned(prevState => {
            const updatedIsOwned = [...prevState]; // Copy of the current state
            plotData.result.forEach((value: string) => {
              const index = parseInt(value, 10) - 1;
              if (index >= 0 && index < updatedIsOwned.length) {
                updatedIsOwned[index] = true;
              }
            });
            return updatedIsOwned; // Return the new state
          });
        }
      } catch (error) {
        console.log("Error loading data:", error);
      }
    }
    loadData();
  }, []);
  const buyTools = async (url: string, tools: string, scope: string, usedToken: string) => {
    try {
      const response = await fetchBuy(url, tools, scope, usedToken);
      if (response) {
        toast.success('Successful');
      }
    } catch (error) {
      console.log('Error occured while making the request', error);
    }
  }
  return (
    <div className="bg-[#D7E9B6] flex flex-col justify-center w-full h-[600px]">
      {/* <Header /> */}
      <OptionBtn />
      <OtherCard plotInfo = {isowned} tokenScope = {tokenScope} setTokenScope = {(e: number) => setTokenScope(e)} id = {id} buyTools = {(url: string, tools: string, scope: string, usedToken: string) => buyTools(url, tools, scope, usedToken)} />
      <div className="flex w-full fixed bottom-0 z-50 left-0">
          <Footer />
        </div>
    </div>
  )
}

export default Others;