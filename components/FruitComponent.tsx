"use client";

import React, { useEffect, useState, useRef, useCallback } from "react";
import Image from "next/image";
import { harvest, cansListButton, recover } from "@/utils/context";
import Tooltip from "./Tooltip";
import { toast } from "react-toastify";
import PlayAudio from "./audio/PlayAudio";
import { fetchSaveState } from "@/pages/api/api";
import { useAdsgram } from "@/components/ads/useAdsgram"

interface FruitComponentProps {
  className: string;
  number: string;
  isSelectedCans: boolean;
  selectedCans: Function;
  scope: Function;
  fruitList: any;
  cansList: any;
  landStatus: (FruitStep | null)[];
  tokenScope: number;
}

const FruitComponent: React.FC<FruitComponentProps> = ({
  className,
  number,
  isSelectedCans,
  selectedCans,
  scope,
  fruitList,
  cansList,
  landStatus,
  tokenScope
}) => {
  return (
    <div className={`absolute ${className}`}>
      <div className="flex flex-col">
        <div className="flex -mb-8 ml-16">
          <Fruit
            fruitList={fruitList}
            cansList={cansList}
            number={`${number}1`}
            scope={scope}
            isSelectedCans={isSelectedCans}
            selectedCans={selectedCans}
            landData = {landStatus[0]}
            tokenScope = {tokenScope}
          />
        </div>
        <div className="flex">
          <Fruit
            fruitList={fruitList}
            cansList={cansList}
            number={`${number}2`}
            scope={scope}
            isSelectedCans={isSelectedCans}
            selectedCans={selectedCans}
            landData = {landStatus[1]}
            tokenScope = {tokenScope}
          />
          <Fruit
            fruitList={fruitList}
            cansList={cansList}
            number={`${number}3`}
            scope={scope}
            isSelectedCans={isSelectedCans}
            selectedCans={selectedCans}
            landData = {landStatus[2]}
            tokenScope = {tokenScope}
          />
        </div>
        <div className="flex -mt-8 ml-16">
          <Fruit
            fruitList={fruitList}
            cansList={cansList}
            number={`${number}4`}
            scope={scope}
            isSelectedCans={isSelectedCans}
            selectedCans={selectedCans}
            landData = {landStatus[3]}
            tokenScope = {tokenScope}
          />
        </div>
      </div>
    </div>
  );
};

interface FruitProps {
  number: string;
  isSelectedCans: boolean;
  selectedCans: Function;
  scope: Function;
  fruitList: ListType[];
  cansList: ListType[];
  landData: FruitStep | null;
  tokenScope: number;
}

type FruitStep = {
  step: number;
  fruits: string;
  currentScope: number;
  selectedCans: boolean;
  selectedFruit: boolean;
};
type ListType = {
  value: string;
  scope: string;
  imgSrc: string;
};
const convertSecondsToHHMMSS = (milliseconds: number): string => {
  const seconds = Math.floor((milliseconds /1000));
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(remainingSeconds).padStart(2, '0')}`;
};
const Fruit: React.FC<FruitProps> = ({
  number,
  isSelectedCans,
  scope,
  fruitList,
  cansList,
  landData,
  tokenScope
}) => {
  const [fruitScopeList, setFruitScopeList] = useState<ListType[]>(fruitList);
  const [cansScopeList, setCansScopeList] = useState<ListType[]>(cansList);
  const [cooldown, setCooldown] = useState<number[]>([0, 0]);
  const [step, setStep] = useState(false);
  const [isHarvest, setIsHarvest] = useState(false);
  const [isRecover, setIsRecover] = useState(false);
  const [isshow, setIsshow] = useState(true);
  const [method, setMethod] = useState<ListType[]>(fruitScopeList || []);
  const [harvestTime, setHarvestTime] = useState<number>(10000);
  const [imgUrl, setImgUrl] = useState<FruitStep[]>([
    {
      step: -1,
      fruits: "apple",
      currentScope: 0,
      selectedCans: isSelectedCans,
      selectedFruit: true,
    },
  ]);
  useEffect(() => {
    if (landData && landData.step > 0) {  // Check if landData is not null
      // Update imgUrl based on landData
      setImgUrl((prevImgUrl) => 
        prevImgUrl.map((img) => {
          if (landData) {
            img.step = landData.step;
            img.fruits = landData.fruits;
            img.currentScope = landData.currentScope;
            img.selectedCans = landData.selectedCans;
            img.selectedFruit = landData.selectedFruit;
          }
          return img;
        })
      );
  
      // Check conditions in landData
      if (landData.step > 0) {
        setStep(true);
      }
      if (!landData.selectedFruit && landData.step > 0 ) {
        setMethod(cansList);
      }
       else {
        setMethod(fruitList);
        setFruitScopeList(fruitList);
        setCansScopeList(cansList);  
      }
  
      if (landData.step === 4) {
        setIsHarvest(true);
        setMethod(harvest);
        setCooldown([0,10000]);
        setLoading(true);
        setIsshow(true);
      } else if (landData.step === 5) {
        setIsRecover(true);
        setMethod(recover);
      }
    } else {
      setFruitScopeList(fruitList);
      setCansScopeList(cansList);
      setMethod(fruitList);
    }
  }, [landData, fruitList, cansList]);
  
  const [loading, setLoading] = useState<boolean>(false);
  const [getCoinScope, setGetCoinScope] = useState<boolean>(false);
  const [audio, setAudio] = useState<number>(3);
  const num: number = Number(number);
  useEffect(() => {
    if (cooldown[0] !== 0) {
      setTimeout(() => {
        setLoading(false);
      }, cooldown[0]);
    }
    setTimeout(() => {
      setImgUrl([
        ...imgUrl.map((img: any, index: any) => {
          if (index == 0 && img.step == 3) {
            img.step = 4;
            setCooldown([0,10000]);
            setLoading(true);
            setIsshow(true);
            return img;
          } else {
            return img;
          }
        }),
      ]);
    }, cooldown[0]);
    setTimeout(() => {
      setImgUrl([
        ...imgUrl.map((img: any, index: any) => {
          if (index == 0 && img.step == 4) {
            img.step = 5;
            setCooldown([0, 0]);
            setMethod(recover);
            setIsRecover(true);
            setIsHarvest(false);
            setLoading(false);
            return img;
          } else {
            return img;
          }
        }),
      ]);
    }, cooldown[1]);
  }, [cooldown]);
  useEffect(() => {
    async function saveData() {
      try {
        const savePlotData = await fetchSaveState(imgUrl[0], num);
      } catch (error) {
        console.log('error');
      }
    }
  
    if (step || isHarvest) {  // Run saveData only if isshow is false
      saveData();
    }
    if (!step && !isHarvest && getCoinScope) {
      saveData();
    }
    localStorage.setItem(number, JSON.stringify(imgUrl[0]));
    if (cooldown[0] > 0 || loading) {
      const interval = setInterval(() => {
        setHarvestTime((prevTimes) => 
          prevTimes > 0 ? prevTimes - 1 : 0, // Only update the first element
        );
      }, 1000);
  
      return () => clearInterval(interval); // Clean up the interval on component unmount
    }
  }, [imgUrl, isshow, harvestTime]);  // Correct dependency array  
  // // Callback when user watches ad till the end
  // const onReward = useCallback(() => {
  //   alert('You have earned a reward!');
  // }, []);

  // // Callback for error during ad or when user skips ad
  // const onError = useCallback((result: any) => {
  //   alert(`Error: ${JSON.stringify(result, null, 4)}`);
  // }, []);

  // // Setup Adsgram
  // const showAd = useAdsgram({ blockId: '2569', onReward, onError }); // Replace 'your-block-id' with your actual block ID
  
  const sss = (e: any) => {    
    if (step && !isHarvest && !isRecover) {
      if (e.scope > 0) {   
        setAudio(1);     
        setTimeout(() => {
          setLoading(false);
        }, 500);
        setImgUrl([
          ...imgUrl.map((img: any, index: any) => {
            if (index == 0) {
              // setLoading(false)
              const newImg = { ...img, step: (img.step + 1) % 6 };
              setLoading(true);
              if (newImg.step === 3) {
                setTimeout(() => {
                  setLoading(true);
                  setCooldown((prevCooldown) => {
                    const newCooldown = [...prevCooldown];
                    newCooldown[0] = 10000;
                    return newCooldown;
                  });
                }, 5000);
                setIsshow(false);
                setIsHarvest(true);
                setMethod(harvest);
              }
              setCansScopeList(prevState => {
                const updatedScope = [...prevState];
                updatedScope.map((cans: any, index: number) => {
                  if (cans.value === e.value) {
                    cans.scope = cans.scope - 1;
                  }
                })
                return updatedScope
              })
              scope(1, e.value, 1);
              return newImg;
            } else {
              return img;
            }
          }),
        ]);
      } else {
        toast.warn("Not enough cans");
        setAudio(3);
      }
    } else if ( !step && !isHarvest && !isRecover ) {
      if (e.scope > 0) {
        // setAudio(2);
        setImgUrl([
          ...imgUrl.map((img: any, index: any) => {
            if (index == 0 && img.selectedFruit ) {
              img.step = 0;
              img.fruits = e.value;
              img.selectedFruit = false;
              setFruitScopeList(prevState => {
                const updatedScope = [...prevState];
                updatedScope.map((fruit: any, index: number) => {
                  if (fruit.value === e.value) {
                    fruit.scope = fruit.scope - 1;
                  }
                })
                return updatedScope
              })
              scope(1, e.value, 2);
              setStep(true);
              setMethod(cansScopeList); 
              return img;
            } 
          }),
        ]);
      } else if (!step) {
        setAudio(2);
        toast.warn("Not enough Fruit");
      }
    }
    if (isHarvest ) {
      setAudio(0);
      setImgUrl([
        ...imgUrl.map((img: any, index: any) => {
          if (index == 0) {
            img.step = -1;
            img.selectedFruit = true;
            switch (img.fruits) {
              case "apple":
                scope(2500, img.fruit, 0);
                break;
              case "pear":
                scope(5000, img.fruit, 0);
                break;
              case "strawberry":
                scope(1000, img.fruit, 0);
                break;
              default:
                break;
            }
            return img;
          } else {
            return img;
          }
        }),
      ]);
      setStep(false);
      setLoading(false);
      setMethod(fruitScopeList);
      setIsHarvest(false);
      setGetCoinScope(true);
      return;
    } else if ( isRecover ) {
      if (e.value === 'ads') {        
        // showAd();
        setImgUrl([
          ...imgUrl.map((img:any, index: any) => {
            if (index === 0) {
              img.step = 3;
              setMethod(harvest);
              setIsHarvest(true);
              setCooldown([10000,10000]);
              setLoading(true);
              setIsshow(true);
            return img
            }
          })
        ]);
        setIsRecover(false);
      } else if(e.value === 'pay' && tokenScope >= 10){
        if (tokenScope >= 10) {
          setImgUrl([
            ...imgUrl.map((img:any, index: any) => {
              if (index === 0) {
                img.step = 4;
                scope(10, img.fruit, 3);
                setMethod(harvest);
                setIsHarvest(true);
                setCooldown([0,10000]);
                setLoading(true);
                setIsshow(true);
                return img
              }
            })
          ]);
          setIsRecover(false);
          setStep(false);
        } else {
          toast.warn("Not enough TOKEN...");
        }
      }
    }
  };
  return (
    <Tooltip
      content={
        <ul className={`grid ${cooldown[0] > 0 || method.length == 1 ? 'grid-cols-1' : 'grid-cols-2'} md:grid-cols-4 gap-2`}>
          {isshow &&
            method.map((value: any, index: number) => (
              <li key={index}>
                <Image
                  id="0"
                  className={`${number}`}
                  src={value.imgSrc}
                  alt={`fruit ${index}`}
                  width={50}
                  height={50}
                  onClick={(e) => {
                    sss(value);
                  }}
                />
              </li>
            ))}
            {
              cooldown[0] > 0 &&
              <li>
                <span>Harvest time</span>
              </li>
            }
        </ul>
      }
      className="cursor-pointer"
    >
      <div className="">
        <Image
          className={`${number}`}
          id="0"
          src={`/fruit/${imgUrl[0].fruits}/${imgUrl[0].step.toString()}.png`}
          alt="apple 1.png"
          width={130}
          height={130}
        />
        {loading && (
          <Image
            src={`/loading/loading.png`}
            alt="loading"
            width={25}
            height={25}
            className={`absolute -mt-14 ml-14 animate-spin`}
          />
        )}
          <Image
            src={`/coin.png`}
            alt="loading"
            width={35}
            height={35}
            className={`absolute ${getCoinScope ? '-mt-14 ml-14': 'hidden'} animate-ping animate-iteration-2 animate-fill-forwards`}
          />
      </div>
      <PlayAudio scope={audio} />
    </Tooltip>
  );
};

export default FruitComponent;
