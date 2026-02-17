"use client";

import React, {useState, useEffect} from "react";
import { CardList } from "../card";
import { fetchBuy } from "@/pages/api/api";
import { toast } from "react-toastify";
import { fetchInventoryData } from "@/pages/api/api";

const Plot: React.FC = () => {
  const [data, setData] = useState<string[]>([]);
  const [isowned, setIsOwned] = useState<boolean[]>([false, false, false]);
  const [tokenScope, setTokenScope] = useState<number>(0);

  useEffect (() => {
    async function loadData() {
      try {
        const data = await fetchInventoryData("plot");
        setIsOwned(prevState => {
          const updatedIsOwned = [...prevState]; // Copy of the current state
          data.result.forEach((value: string) => {
            const index = parseInt(value, 10) - 1;
            if (index >= 0 && index < updatedIsOwned.length) {
              updatedIsOwned[index] = true;
            }
          });
          return updatedIsOwned; // Return the new state
        });
        const dataToken = await fetchInventoryData("all");
        setTokenScope(Number(dataToken.userTokens));
      } catch (error) {
        console.log("Error loading data:", error);
      }
    };
    loadData();
  }, [])
  useEffect (() => {
      try {
        setIsOwned(prevState => {
          const updatedIsOwned = [...prevState]; // Copy of the current state
          data.forEach((value: string) => {
            const index = parseInt(value, 10) - 1;
            if (index >= 0 && index < updatedIsOwned.length) {
              updatedIsOwned[index] = true;
            }
          });
          return updatedIsOwned; // Return the new state
        });
      } catch (error) {
        console.log("Error loading data:", error);
      }
  }, [data])
  const buyTools = async (url: string, tools: string, scope: string, usedToken:string) => {
    try {
      const response = await fetchBuy(url, tools, scope, usedToken);
      if (response) {
        toast.success("Successful");
        setTimeout(() => {
          setData(response)
        }, 1000);
      } else {
        toast.warn(response.error)
      }
    } catch (error) {
      console.log("Error occured while making the request", error);
    }
  };

  return (
    <>
      <div className="flex flex-col w-full pb-24">
        <CardList
          buyTools={(url: string, tools: string, scope: string) =>
            {
              buyTools(url, tools, scope, '100')
            }
          }
          tokenScope = {tokenScope}
          imageLand="/land-1.png"
          coinText={`${isowned[0] ? 'Owned':''}`}
          owned={isowned[0]}
        />
        <CardList
          buyTools={(url: string, tools: string, scope: string) =>{
            if (tokenScope >= 50000 ) {
              buyTools(url, tools, scope, '50000');
              setTokenScope(tokenScope - 50000);
            } else {
              toast.warn("Not enough TOKEN...");
            }
          }}
          tokenScope = {tokenScope}
          imageLand="/land-2.png"
          coinText={`${isowned[1] ? 'Owned': '50000 coins'}`}
          owned={isowned[1]}
        />
        <CardList
          buyTools={(url: string, tools: string, scope: string) =>{
            if (tokenScope >= 100000) {
              buyTools(url, tools, scope, '100000');
              setTokenScope(tokenScope - 100000);
            } else {
              toast.warn("Not enough TOKEN...");
            }
          }}
          tokenScope = {tokenScope}
          imageLand="/land-3.png"
          coinText={`${isowned[2] ? 'Owned': '100000 coins'}`}
          owned={isowned[2]}
        />
      </div>
    </>
  );
};

export default Plot;
