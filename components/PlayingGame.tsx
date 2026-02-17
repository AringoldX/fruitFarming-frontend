"use client";

import React from "react";
import { useState, useRef, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";
import FruitComponent from "./FruitComponent";
import Scope from "./Scope";
import { cansListData, fruitListData } from "@/utils/context";
import { fetchInventoryData, fetchChangeInventoryData, fetchGetLandData } from "@/pages/api/api";
type listType = {
  value: string;
  scope: string;
  imgSrc: string;
}
interface myLandIDProps{
  id:string;
  level: string
}
let once = false;

const PlayingGame:React.FC<myLandIDProps> = ({id, level}) => {
  const [bgPosition, setBgPosition] = useState({ x: 0, y: 0 });
  const [imageSize, setImageSize] = useState({ width: 1000, height: 0 }); // Initial width, height will be updated
  const dragging = useRef(false);
  const lastPosition = useRef({ x: 0, y: 0 });
  const containerRef = useRef<HTMLDivElement>(null);
  const [scope, setScope] = useState<number[]>([0, 0, 0]);
  const [isSelectedCans, setSelectedCans] = useState<boolean>(true);
  const [fruitList, setFruitList] = useState<listType[]>([]);
  const [cansList, setCansList] = useState<listType[]>([]);
  const [landStatus, setLandStatus] = useState<any[]>([]);
  const nullValue = [null, null, null, null];

  useEffect(() => {
    // const img = new window.Image();
    // img.src = `/land/${level}`;
    // img.onload = () => {
    //   setImageSize({ width: 1000, height: img.height });
    // };
    async function loadData() {
      try {
        // if (once) {
          const data = await fetchInventoryData("all");
          const validPairs: { [key: string]: string } = {
            "1": "strawberry",
            "2": "apple",
            "3": "pear"
          };
          setScope(prevState => {
            const updatedScope = [...prevState]; // Copy of the current state
            let matchFound = false;
            data.fruitResult.forEach((fruit:any) => {
              
              if (fruit.fruit === validPairs[id]) {
                updatedScope[2] = Number(fruit.scope)
                matchFound = true;
              }
            })
            if (!matchFound) {
              updatedScope[2] = 0;
              matchFound = false
            }
            
            data.waterResult.forEach((cans:any) => {
              if (cans.cans === id){
                updatedScope[1] = Number(cans.scope)
                matchFound = true;
              }
            })
            if (!matchFound) {
              updatedScope[1] = 0;
              matchFound = false
            }
            updatedScope[0] = Number(data.userTokens);
            
            return updatedScope; // Return the new state
          })
          setFruitList(prevState => {
            const updatedScope = [...prevState];
            let matchFound = false;
            data.fruitResult.forEach((fruit:any) => {
              if (fruit.fruit === validPairs[id]) {
                updatedScope.push({ value: fruit.fruit, scope: fruit.scope, imgSrc: fruit.imgSrc });
                matchFound = true
              }
            })
            if (!matchFound) {
              fruitListData.forEach((fruit:any, index: number) => {
                const num = index + 1;
                if (num.toString() === id) {
                  updatedScope.push({ value: fruit.value, scope: fruit.scope, imgSrc: fruit.imgSrc });
                }
              })
            }
            return updatedScope
          })
          setCansList(prevState => {
            const updatedScope = [...prevState];
            let matchFound = false;
            data.waterResult.forEach((cans:any) => {
              if (cans.cans === id){
                updatedScope.push({value:cans.cans, scope: cans.scope, imgSrc:cans.imgSrc});
                matchFound = true
              }             
            })
            if (!matchFound) {
              cansListData.forEach((cans:any) => {
                if (cans.value === id){
                  updatedScope.push({value:cans.value, scope: cans.scope, imgSrc:cans.imgSrc});
                }
              })
            }
            return updatedScope
          })
          const plotData = await fetchGetLandData(Number(id));
          setLandStatus(plotData);
        // }
        // once = true;
      } catch (error) {
        console.log("Error loading data:", error);
      }
    } 
    loadData();
  }, []);
  const getMaxOffsets = () => {
    if (!containerRef.current) return { x: 0, y: 0 };

    const containerWidth = containerRef.current.offsetWidth;
    const containerHeight = containerRef.current.offsetHeight;
    const maxOffsetX = Math.max(0, imageSize.width - containerWidth);
    const maxOffsetY = Math.max(0, imageSize.height - containerHeight);

    return { x: maxOffsetX, y: maxOffsetY };
  };

  const handleMouseDown = (e:any) => {
    dragging.current = true;
    lastPosition.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e:any) => {
    if (!dragging.current) return;

    const dx = e.clientX - lastPosition.current.x;
    const dy = e.clientY - lastPosition.current.y;
    const maxOffsets = getMaxOffsets();

    setBgPosition((prev) => {
      const newX = Math.min(Math.max(prev.x + dx, -maxOffsets.x), 0);
      const newY = Math.min(Math.max(prev.y + dy, -maxOffsets.y), 0);
      return { x: newX, y: newY };
    });

    lastPosition.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    dragging.current = false;
  };

  const handleTouchStart = (e:any) => {
    dragging.current = true;
    lastPosition.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchMove = (e:any) => {
    if (!dragging.current) return;

    const dx = e.touches[0].clientX - lastPosition.current.x;
    const dy = e.touches[0].clientY - lastPosition.current.y;
    const maxOffsets = getMaxOffsets();

    setBgPosition((prev) => {
      const newX = Math.min(Math.max(prev.x + dx, -maxOffsets.x), 0);
      const newY = Math.min(Math.max(prev.y + dy, -maxOffsets.y), 0);
      return { x: newX, y: newY };
    });

    lastPosition.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = () => {
    dragging.current = false;
  };

  const selectedCans = (e:any) => {
    setSelectedCans(e);
  }

  const handleScope = async (e: number, tools: string, index: number) => { 
    //e: scope, tools: 'apple, cans_1....', index: cans, seedings, tokens
    setScope(prevScope => {
      const newScope = [...prevScope];
      
      switch (index) {
        case 0:
          newScope[index] = (prevScope[index] || 0) + e;

          break;
        case 1:
        case 2:
          newScope[index] = (prevScope[index] || 0) - 1;
          break;
        case 3:
          newScope[0] = (prevScope[0] || 0) - e;
        default:
          break;
      }
      
      return newScope;
    });    // Handle side effects (e.g., API calls) separately
    if (index === 1 || index === 2) {
      const type = index === 1 ? 'cans' : 'seedings';
      try {
        await fetchChangeInventoryData(type, tools, (scope[index]-1).toString());
      } catch (error) {
        console.error('Failed to update inventory:', error);
      }
    } else {
      try {
        await fetchChangeInventoryData('tokens', tools, (scope[0]+ e).toString())
      } catch (error) {
        
      }
    }
  };

  return (
    <div className="bg-[#D7E9B6] flex flex-col w-full h-full">
      {/* <div className="bg-[#D7E9B6] flex w-full fixed top-0 z-50 left-0">
        <Header />
      </div> */}
      <div
        ref={containerRef}
        className="relative overflow-hidden w-full h-[90vh] sm:h-[80vh] md:h-[70vh] lg:h-[60vh] xl:h-[50vh] mb-[98px]"
        style={{
          backgroundImage: `url(/land/${level})`,
          backgroundSize: "1000px 100vh",
          backgroundPosition: `${bgPosition.x}px ${bgPosition.y}px`,
          cursor: "grab",
        }}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="fixed top-4 right-0 z-50 p-2 sm:p-4 md:p-6 lg:p-8 xl:p-10">
          <div className="flex">
            <Scope imgSrc="/scope/coin_scope.png" type="coinScope" scope={scope[0]} url="/shop/Coins" />
            <Scope imgSrc="/scope/water_scope.png" type="waterScope" scope={scope[1]} url="/shop/Cans" />
            <Scope imgSrc="/scope/fruit_scope.png" type="fruitScope" scope={scope[2]} url="/shop/Seedlings" />
          </div>
        </div>
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            transform: `translate(${bgPosition.x}px, ${bgPosition.y}px)`,
          }}
        >
          {
            id === '1' && 
            <>
              <FruitComponent tokenScope = {scope[0]} landStatus= {Array.isArray(landStatus) && landStatus.length > 0 ? landStatus[0] : nullValue} fruitList={fruitList} cansList={cansList} className="bottom-12 -right-12" scope={(e:any, tools:string, index:number ) => {handleScope(e, tools, index)}} number={`${id}1`} isSelectedCans={isSelectedCans} selectedCans = {(e:any) => {selectedCans(e)}} />
              <FruitComponent tokenScope = {scope[0]} landStatus= {Array.isArray(landStatus) && landStatus.length > 0 ? landStatus[1] : nullValue} fruitList={fruitList} cansList={cansList} className="-bottom-24 -right-56" scope={(e:any, tools:string, index:number ) => {handleScope(e, tools, index)}} number={`${id}2`} isSelectedCans={isSelectedCans} selectedCans = {(e:any) => {selectedCans(e)}} />
              <FruitComponent tokenScope = {scope[0]} landStatus= {Array.isArray(landStatus) && landStatus.length > 0 ? landStatus[2] : nullValue} fruitList={fruitList} cansList={cansList} className="-bottom-2 -right-[360px]" scope={(e:any, tools:string, index:number ) => {handleScope(e, tools, index)}} number={`${id}3`} isSelectedCans={isSelectedCans} selectedCans = {(e:any) => {selectedCans(e)}} />
              <FruitComponent tokenScope = {scope[0]} landStatus= {Array.isArray(landStatus) && landStatus.length > 0 ? landStatus[3] : nullValue} fruitList={fruitList} cansList={cansList} className="bottom-[132px] -right-[190px]" scope={(e:any, tools:string, index:number ) => {handleScope(e, tools, index)}} number={`${id}4`} isSelectedCans={isSelectedCans} selectedCans = {(e:any) => {selectedCans(e)}} />
              <FruitComponent tokenScope = {scope[0]} landStatus= {Array.isArray(landStatus) && landStatus.length > 0 ? landStatus[4] : nullValue} fruitList={fruitList} cansList={cansList} className="bottom-[355px] -right-[505px]" scope={(e:any, tools:string, index:number ) => {handleScope(e, tools, index)}} number={`${id}5`} isSelectedCans={isSelectedCans} selectedCans = {(e:any) => {selectedCans(e)}} />
              <FruitComponent tokenScope = {scope[0]} landStatus= {Array.isArray(landStatus) && landStatus.length > 0 ? landStatus[5] : nullValue} fruitList={fruitList} cansList={cansList} className="bottom-20 -right-[500px]" scope={(e:any, tools:string, index:number ) => {handleScope(e, tools, index)}} number={`${id}6`} isSelectedCans={isSelectedCans} selectedCans = {(e:any) => {selectedCans(e)}} />
            </>
          }
          {
            id === '2' && 
            <>
              <FruitComponent tokenScope = {scope[0]} landStatus= {Array.isArray(landStatus) && landStatus.length > 0 ? landStatus[0] : nullValue} fruitList={fruitList} cansList={cansList} className="bottom-[70px] right-20" scope={(e:any, tools:string, index:number ) => {handleScope(e, tools, index)}} number={`${id}1`} isSelectedCans={isSelectedCans} selectedCans = {(e:any) => {selectedCans(e)}} />
              <FruitComponent tokenScope = {scope[0]} landStatus= {Array.isArray(landStatus) && landStatus.length > 0 ? landStatus[1] : nullValue} fruitList={fruitList} cansList={cansList} className="-bottom-7 -right-14" scope={(e:any, tools:string, index:number ) => {handleScope(e, tools, index)}} number={`${id}2`} isSelectedCans={isSelectedCans} selectedCans = {(e:any) => {selectedCans(e)}} />
              <FruitComponent tokenScope = {scope[0]} landStatus= {Array.isArray(landStatus) && landStatus.length > 0 ? landStatus[2] : nullValue} fruitList={fruitList} cansList={cansList} className="-bottom-28 -right-60" scope={(e:any, tools:string, index:number ) => {handleScope(e, tools, index)}} number={`${id}3`} isSelectedCans={isSelectedCans} selectedCans = {(e:any) => {selectedCans(e)}} />
              <FruitComponent tokenScope = {scope[0]} landStatus= {Array.isArray(landStatus) && landStatus.length > 0 ? landStatus[3] : nullValue} fruitList={fruitList} cansList={cansList} className="-bottom-16 -right-[450px]" scope={(e:any, tools:string, index:number ) => {handleScope(e, tools, index)}} number={`${id}4`} isSelectedCans={isSelectedCans} selectedCans = {(e:any) => {selectedCans(e)}} />
              <FruitComponent tokenScope = {scope[0]} landStatus= {Array.isArray(landStatus) && landStatus.length > 0 ? landStatus[4] : nullValue} fruitList={fruitList} cansList={cansList} className="bottom-[320px] -right-[550px]" scope={(e:any, tools:string, index:number ) => {handleScope(e, tools, index)}} number={`${id}5`} isSelectedCans={isSelectedCans} selectedCans = {(e:any) => {selectedCans(e)}} />
            </>
          }
          {
            id === '3' && 
            <>
              <FruitComponent tokenScope = {scope[0]} landStatus= {Array.isArray(landStatus) && landStatus.length > 0 ? landStatus[0] : nullValue} fruitList={fruitList} cansList={cansList} className="bottom-32 -right-2" scope={(e:any, tools:string, index:number ) => {handleScope(e, tools, index)}} number={`${id}1`} isSelectedCans={isSelectedCans} selectedCans = {(e:any) => {selectedCans(e)}} />
              <FruitComponent tokenScope = {scope[0]} landStatus= {Array.isArray(landStatus) && landStatus.length > 0 ? landStatus[1] : nullValue} fruitList={fruitList} cansList={cansList} className="bottom-56 -right-[190px]" scope={(e:any, tools:string, index:number ) => {handleScope(e, tools, index)}} number={`${id}2`} isSelectedCans={isSelectedCans} selectedCans = {(e:any) => {selectedCans(e)}} />
              <FruitComponent tokenScope = {scope[0]} landStatus= {Array.isArray(landStatus) && landStatus.length > 0 ? landStatus[2] : nullValue} fruitList={fruitList} cansList={cansList} className="bottom-32 -right-[390px]" scope={(e:any, tools:string, index:number ) => {handleScope(e, tools, index)}} number={`${id}3`} isSelectedCans={isSelectedCans} selectedCans = {(e:any) => {selectedCans(e)}} />
            </>
          }
        </div>
      </div>
      <div className="flex z-50 w-full fixed bottom-0 left-0">
        <Footer />
      </div>
    </div>
  );
};

export default PlayingGame;
