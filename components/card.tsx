"use client";
import React, { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { toast } from "react-toastify";
import RewardComponent from "./bonus/RewardComponent";
import { fetchSetBonusData, fetchGetTaskListData, fetchUpdateTask, fetchClaimedTask, fetchGetTasksData, fetchGetReferralLink } from '@/pages/api/api';

interface CardProps {
  tokenScope: number;
  imageLand: string;
  coinText: string;
  owned: boolean; 
  buyTools: Function;
}

const CardList: React.FC<CardProps> = ({ tokenScope, imageLand, coinText, owned, buyTools }) => {
  let tools = '';
  const tokenValidate = (value:number) => {
    if ( tokenScope > value) {
      return true;
    }
    return false;
  }
  switch (imageLand) {
    case '/land-1.png':
      tools = '1';
      break;
    case '/land-2.png':
      tools = '2';
      break;
    case '/land-3.png':
      tools = '3';
      break;
    default:
      break;
  }
  return (
    <>
      <div className="flex p-5 w-full justify-center">
        <div className="flex flex-col w-full">
          <div
            className="relative flex p-5 w-full justify-center bg-cover bg-center"
            style={{ backgroundImage: "url(/table.png)", height: "300px" }}
          >
            <div className="flex flex-col items-center justify-between w-full h-full relative">
              <div className="flex justify-between items-center gap-5">
                <Image
                  src={"/coin.png"}
                  width={100}
                  height={100}
                  alt="coin.png"
                  className=" w-[40px] h-auto"
                />
                <span className="text-black font-bold">{coinText}</span>
              </div>
              <div className="flex items-center justify-between">
                <Image
                  src={`${imageLand}`}
                  width={100}
                  height={100}
                  alt="seedling.png"
                  className="w-[200px] h-auto"
                />
              </div>
              <div className="bottom-0 left-0 w-full flex justify-center">
                <a onClick={(e) => {
                  e.preventDefault(); // Prevent default link behavior
                  if (!owned) {
                    return buyTools('plot', tools, tools)
                  }
                  toast.warn("Already buying");
                }}>
                  <Image
                    src={`${owned ? "/btn_own.png" : "/btn_buy.png"}`}
                    width={100}
                    height={100}
                    alt="btn-own.png"
                    className="w-[140px] md:w-[500px] h-auto"
                  />
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

interface OtherCardProps {
  plotInfo: boolean[];
  tokenScope: number;
  setTokenScope: Function;
  id: string;
  buyTools:Function;
}

const OtherCard: React.FC<OtherCardProps> = ({ plotInfo, setTokenScope, tokenScope, id, buyTools }) => {

  const tokenValidate = (value: number): boolean => {
    return tokenScope >= value;
  };
  const items: JSX.Element[] = [];
  switch (id) {
    case "Seedlings":
      items.push(
        <div key={id} className="grid grid-cols-3 gap-2 w-full">
          <a
            onClick={(e) => {
              e.preventDefault(); // Prevent default link behavior
              if (tokenValidate(100)) {
                setTokenScope(tokenScope - 100);
                buyTools("seedings", "strawberry", "1", '100');
              } else {
                toast.warn("Not enough TOKEN...");
              }
            }}
          >
            <Image
              src="/seedling_1.png"
              width={100}
              height={100}
              alt="Strawberry seedling"
              className="w-[80px] h-[120px]"
            />
          </a>
          <a
            onClick={(e) => {
              e.preventDefault(); // Prevent default link behavior
              if (plotInfo[1]) {
                if (tokenValidate(250)) {
                  buyTools("seedings", "apple", "1", "250");
                  setTokenScope(tokenScope - 250);
                } else {
                  toast.warn("Not enough TOKEN...");
                }
              }
              else {
                toast.warn("You have to buy it before you can use Polt 2.");
              }
            }}
          >
            <Image
              src="/seedling_2.png"
              width={100}
              height={100}
              alt="Apple seedling"
              className={`w-[80px] h-[120px] ${plotInfo[1] ? '' : 'opacity-45'}`}
            />
          </a>
          <a
            onClick={(e) => {
              e.preventDefault(); // Prevent default link behavior
              if (plotInfo[2]) {
                if (tokenValidate(500)) {
                  buyTools("seedings", "pear", "1", '500');
                  setTokenScope(tokenScope - 500);
                } else {
                  toast.warn("Not enough TOKEN...");
                }                
              } else {
                toast.warn("You have to buy it before you can use Polt 3.");
              }
            }}
          >
            <Image
              src="/seedling_3.png"
              width={100}
              height={100}
              alt="Pear seedling"
              className={`w-[80px] h-[120px] ${plotInfo[2] ? '' : 'opacity-45'}`}
            />
          </a>
        </div>
      );
      break;
    case "Cans":
      items.push(
        <div key={id} className="grid grid-cols-3 gap-2 w-full">
          <a
            onClick={(e) => {
              e.preventDefault(); // Prevent default link behavior
              if (plotInfo[1]) {
                if (tokenValidate(150)) {
                  buyTools("cans", "2", "3", '150');
                  setTokenScope(tokenScope - 150);
                } else {
                  toast.warn("Not enough TOKEN...");
                }
              } else {
                toast.warn("You have to buy it before you can use Polt 2.");
              }
            }}
          >
            <Image
              src="/cans_1.png"
              width={100}
              height={100}
              alt="5 cans"
              className={`w-[80px] h-[120px] ${plotInfo[1] ? '' : 'opacity-45'}`}
            />
          </a>
          <a
            onClick={(e) => {
              e.preventDefault(); // Prevent default link behavior
              if (tokenValidate(10 * 1)) {
                buyTools("cans", "1", "3", '100');
                setTokenScope(tokenScope - (10 * 1));
              } else {
                toast.warn("Not enough TOKEN...");
              }
            }}
          >
            <Image
              src="/cans_2.png"
              width={100}
              height={100}
              alt="1 can"
              className="w-[80px] h-[120px]"
            />
          </a>
          <a
            onClick={(e) => {
              e.preventDefault(); // Prevent default link behavior
              if (plotInfo[2]) {
                if (tokenValidate(50 * 10)) {
                  buyTools("cans", "3", "3", '300');
                  setTokenScope(tokenScope - (50 * 10));
                } else {
                  toast.warn("Not enough TOKEN...");
                }
              } else {
                toast.warn("You have to buy it before you can use Polt 3.");
              }
            }}
          >
            <Image
              src="/cans_3.png"
              width={100}
              height={100}
              alt="10 cans"
              className={`w-[80px] h-[120px] ${plotInfo[2] ? '' : 'opacity-45'}`}
            />
          </a>
        </div>
      );
      break;
    case "Coins":
      items.push(
        <div key={id} className="grid grid-cols-3 gap-2 w-full">
          <a
            // onClick={(e) => {
            //   e.preventDefault(); // Prevent default link behavior
            //   buyTools("tokens", "1", "300", '100');
            // }}
          >
            <Image
              src="/tokens_1.png"
              width={100}
              height={100}
              alt="100 tokens"
              className="w-[80px] h-[120px]"
            />
          </a>
          <a
            // onClick={(e) => {
            //   e.preventDefault(); // Prevent default link behavior
            //   buyTools("tokens", "2", "1800", '500');
            // }}
          >
            <Image
              src="/tokens_2.png"
              width={100}
              height={100}
              alt="500 tokens"
              className="w-[80px] h-[120px]"
            />
          </a>
          <a
            // onClick={(e) => {
            //   e.preventDefault(); // Prevent default link behavior
            //   buyTools("tokens", "3", "4000", '1000');
            // }}
          >
            <Image
              src="/tokens_3.png"
              width={100}
              height={100}
              alt="1000 tokens"
              className="w-[80px] h-[120px]"
            />
          </a>
        </div>
      );
      break;
    default:
      break;
  }

  return (
    <div className="flex p-5 w-full justify-center mb-44 relative">
      <Image
        src="/table.png"
        width={100}
        height={90}
        alt="Table"
        className="relative flex w-full h-[250px]"
      />
      <div className="absolute mt-5">
        <div className="flex text-center items-center w-full justify-center gap-3">
          <Image src="/coin.png" width={40} height={40} alt="Coin" />
          <p className="text-black font-bold">
            Buy <span className="first-letter:uppercase">{id}</span>
          </p>
        </div>
      </div>
      <div className="absolute mt-16">
        <div className="flex relative items-center">
          {items}
        </div>
      </div>
    </div>
  );
};

export default OtherCard;

const ReferralCard: React.FC = () => {
  const [referralId, setReferralId] = useState<string>("");
  const [copied, setCopied] = useState(false);
  useEffect(() => {
    async function getLink() {
      const referralId = await fetchGetReferralLink();
      console.log(referralId.userid);
      setReferralId(`https://t.me/farmFruit_Bot_bot?start=${referralId.userid}`)
    }
    getLink()
  },[])
  const coinValue = [
    {
      detail: "1 friend: 50coins",
    },
    {
      detail: "5 friend: 1 extra plot of land",
    },
    {
      detail: "10 friend: 1 special seeding(Apple or Pear)",
    },
  ];
  const copyToClipboard = () => {
    const textToCopy = referralId;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000); // Reset after 2 seconds
    }).catch(err => {
      console.error("Failed to copy text: ", err);
    });
  };
  return (
    <>
      <div
        className="relative flex flex-col mt-5 p-5 w-full bg-cover bg-center"
        style={{
          backgroundImage: "url(/table.png)",
          height: "480px",
          backgroundSize: "90% 100%",
          backgroundRepeat: "no-repeat"
        }}
      >
        {/* Content Overlay */}
        <div className="relative flex flex-col items-center justify-center h-full w-full">
          {/* Refer to Earn Section */}
          <div className="flex justify-center items-center gap-5 mt-10">
            <Image src={"/coin.png"} width={40} height={40} alt="coin.png" />
            <span className="text-black font-bold">Refer to Earn</span>
          </div>

          {/* Title and Referral Code */}
          <div
            className="relative flex flex-col items-center bg-cover bg-center w-full px-10 bg-no-repeat"
            style={{
              backgroundImage: "url(/title.png)",
              backgroundSize: "250px 100%",
              height: "100vh",
            }}
          >
            <div className="flex flex-col items-center justify-center w-full h-full bg-opacity-50">
              <input type="text" className="text-black text-center py-2 bg-transparent" placeholder={referralId} readOnly/>
            </div>
          </div>

          {/* Copy Code and How It Works */}
          <div className="flex flex-col items-center border-b-2 border-slate-600 space-y-2">
            <div className="flex items-center gap-5">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width={24}
                height={24}
                viewBox="0 0 24 24"
              >
                <path
                  fill="#7aee63"
                  d="M18.355 6.54h-1.94V4.69a2.69 2.69 0 0 0-1.646-2.484A2.66 2.66 0 0 0 13.745 2h-8.05a2.68 2.68 0 0 0-2.67 2.69v10.09a2.68 2.68 0 0 0 2.67 2.69h1.94v1.85a2.68 2.68 0 0 0 2.67 2.68h8a2.68 2.68 0 0 0 2.67-2.68V9.23a2.69 2.69 0 0 0-2.62-2.69M7.635 9.23v6.74h-1.94a1.18 1.18 0 0 1-1.17-1.19V4.69a1.18 1.18 0 0 1 1.17-1.19h8.05a1.18 1.18 0 0 1 1.17 1.19v1.85h-4.61a2.69 2.69 0 0 0-2.67 2.69"
                ></path>
              </svg>
              <span className="text-[#7aee63] font-bold"onClick={copyToClipboard}>{copied ? "Copied!" : "Copy code"}</span>
            </div>
            <div className="flex items-center gap-5">
              <span className="text-black font-bold">How does it work?</span>
            </div>
            {coinValue.map((value: any, index: number) => (
              <div key={index} className="flex items-center gap-1">
                <Image
                  src={"/coin.png"}
                  width={30}
                  height={30}
                  alt="coin.png"
                />
                <span className="text-black text-xs font-semibold">
                  {value.detail}
                </span>
              </div>
            ))}
          </div>

          {/* Current Reward Section */}
          <div className="flex flex-col items-center mt-10 pb-10">
            <div className="flex items-center gap-3">
              <Image src={"/coin.png"} width={30} height={30} alt="coin.png" />
              <span className="text-[#7aee63] text-xl font-bold">
                345 coins
              </span>
            </div>
            <p className="text-sm text-center mt-2 text-black">Your current Reward</p>
          </div>
        </div>
      </div>
    </>
  );
};

type TaskCardType = {
  key: any,
  title: string;
  coins: string;
  status: number;
  max: number;
  href: string,
  claimed: boolean
}

const TaskCard: React.FC = () => {
  const [specialList, setSpecailTaskList] = useState<TaskCardType[]>([])
  const [dailyList, setDailyTaskList] = useState<TaskCardType[]>([]);
  const [adsList, setAdsList] = useState<TaskCardType[]>([]);

  useEffect(() => {
    async function loadData() {
      try {
        const { specialTask, dailyTask } = await fetchGetTaskListData();
        setSpecailTaskList(specialTask || []);
        setDailyTaskList(dailyTask || []);
        const data = await fetchGetTasksData();
        setAdsList(data || []);
      } catch (error) {
        console.log("Error loading data:", error);
      }       
    }
    loadData();
  }, [])
  
  const handleTask = async (title: string, isClaim: boolean, taskType: number) => {
    try {
      // Update the task list based on the type
      const updateTaskList = (tasks: TaskCardType[]) =>
        tasks.map((task) =>
          task.title === title
            ? isClaim
              ? { ...task, claimed: true } // Mark task as claimed
              : { ...task, status: Math.min(task.status + 1, task.max) } // Increment status, cap at max
            : task
        );
      switch (taskType) {
        case 1:
          setSpecailTaskList((prevTasks) => updateTaskList(prevTasks));
          await fetchUpdateTask(title, true);
          break;
        case 2:
          setDailyTaskList((prevTasks) => updateTaskList(prevTasks));
          await fetchUpdateTask(title, false);
          break;
        case 3:
          setAdsList((prevTasks) => updateTaskList(prevTasks));
          break;
        default:
          break;
      }
    } catch (error) {
      console.error("Error updating task:", error);
    }
  };
  
  return (
    <>
      <div className="flex p-5 w-full justify-center">
        <div className="flex w-full justify-center">
          <Image
            src={"/title.png"}
            width={100}
            height={100}
            alt="tasks.png"
            className="w-full h-auto"
          />
          <div className="absolute mt-4 ">
            <div className="flex text-center items-center w-full justify-center gap-5">
              <Image
                src={"/coin.png"}
                width={100}
                height={100}
                alt="coin.png"
                className=" w-[40px] h-auto"
              />
              <p className="text-white text-2xl font-bold">Your Current Task</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-2 pb-28">
        {specialList.map((value: any, index: number) => (
          <div key={index} className="flex px-2 w-full justify-center">
            <div
              className="relative flex items-center bg-cover"
              style={{
                backgroundImage: "url(/table_1.png)",
                height: "90px",
                width: "100%",
                backgroundSize: "100% 100%",
              }}
            >
                <div className="flex justify-between w-full p-3 px-10">
                  <Link href={value.href}>
                    <div className="flex flex-col">
                      <span className="font-semibold text-sm text-black">{value.title}</span>
                    </div>
                  </Link>
                  <div className="flex items-center">
                    <div
                      className="flex items-center" 
                      style={value.claimed ? { pointerEvents: 'none', opacity: 0.5 } : {}}
                      onClick={() => {
                        if (value.status !== value.max){
                          handleTask(value.title, false, 1)
                          window.open(value.href)
                        } else if (!value.claimed) {
                          handleTask(value.title, false, 1)
                          fetchClaimedTask(value.title, value.coins, true)
                        }
                      }}
                    >
                      <Image
                        src={`${value.status === value.max ? '/tasks_3_4.png' : '/coin.png'}`}
                        width={30}
                        height={30}
                        alt="coin.png"
                        className="w-[30px] h-auto"
                      />
                      {value.status === value.max ? '':<span className="text-black text-sm">{value.coins}</span>}
                    </div>
                  </div>
                </div>
            </div>
          </div>
        ))}
        <TaskItemsCard taskItems={dailyList} coin = {'coin'} handleTask={handleTask} />
        <TaskItemsCard taskItems={adsList} coin = {'adscoin'} handleTask={handleTask} />
      </div>
    </>
  );
};
interface TaskItemsCardProps{
  taskItems: TaskCardType[] | null;
  coin: string;
  handleTask: (title: string, claimed: boolean, taskType: number) => void;
}

declare global {
  interface Window {
      show_8511894: () => Promise<void>;
  }
}

const TaskItemsCard: React.FC<TaskItemsCardProps> = ({ taskItems, coin, handleTask }) => {
  useEffect(() => {
    if (!document.querySelector(`script[data-zone="8511894"]`)) {
      const tag = document.createElement("script");
      tag.src = "//niphaumeenses.net/vignette.min.js";
      tag.dataset.zone = "8511894";
      tag.dataset.sdk = "show_8511894";
      document.body.appendChild(tag);
    }
  }, []);
  const showAd = useCallback(() => {
    let isAdShown = false; // Lock variable
    return async (title: string, claimed: boolean, taskType: number) => {
      if (isAdShown) return;
      isAdShown = true;

      if (window.show_8511894) {
        try {
          await window.show_8511894();
          console.log("Ad viewed successfully!");
          handleTask(title, claimed, taskType);
          return;
        } catch (error) {
          console.error("Error showing ad:", error);
        } finally {
          isAdShown = false; // Release lock after ad is shown
        }
      } else {
        console.error("Ad function is not available.");
        isAdShown = false; // Release lock if ad function is unavailable
      }
    };
  }, [handleTask]);
  const handleClick = useCallback(
    (value: TaskCardType) => {
      console.log("handleClick triggered for:", value.title);
      const { title, status, max, claimed, coins } = value;

      if (status !== max) {
        if (title === "Watch an Ads") {
          showAd()(title, claimed, 2); // Show ad for "Watch an Ads"
        } else {
          const taskType = title === "Check-in to your Adsvilla account" ? 2 : 3;
          title === "Check-in to your Adsvilla account"
            ? handleTask(title, claimed, taskType)
            : "";
          window.open("https://adsvilla.net"); // Open URL for the task
        }
      } else if (!claimed) {
        if (["Watch an Ads", "Check-in to your Adsvilla account"].includes(title)) {
          fetchClaimedTask(title, coins, false); // Fetch claimed task for specific titles
        } else {
          fetchSetBonusData("token", coins); // Set bonus data for other tasks
        }
      }
    },
    [handleTask, fetchClaimedTask, fetchSetBonusData, showAd]
  );
  const items = Array.isArray(taskItems) ? taskItems : [];
  return (
    items.map((value: any, index: number) => (
      <div key={index} className="flex px-2 w-full justify-center">
        <div
          className="relative flex items-center bg-cover"
          style={{
            backgroundImage: "url(/table_1.png)",
            height: "90px",
            width: "100%",
            backgroundSize: "100% 100%",
          }}
        >
          <div className="grid grid-cols-4 justify-between w-full p-3 px-10">
            <div className="flex flex-col col-span-3">
              <span className="font-semibold text-sm text-black">{value.title}</span>
              <div className="flex items-center">
                <Image
                  src={`/${coin}.png`}
                  width={30}
                  height={30}
                  alt="coin.png"
                  className="w-[30px] h-auto"
                />
                <span className="text-black text-sm">{value.coins}</span>
              </div>
            </div>
            <div className="flex right-0 justify-end items-center">
              <div 
                className="relative flex items-center justify-center" 
                style={value.claimed ? { pointerEvents: 'none', opacity: 0.5 } : {}}
                onClick={(event) => {
                  event.stopPropagation();
                  handleClick(value);
                }}
              >
                {
                  <Image
                    src={`${value.status !== value.max ? '/tasks_3.png' : '/tasks_3_4.png'}`}
                    width={100}
                    height={100}
                    alt="tasks"
                    className="w-full h-auto"
                  />
                }
                {
                  value.status !== value.max ? (
                    <p className="text-slate-200 absolute -mt-1 text-[12px] font-bold">
                      {value.status}/{value.max}
                    </p>
                  ) : null
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    ))
  )
}
interface inventoryProps{
  tokenData: string,
  plotLength: number,
  scope: any
}
let plot = ["land-1.png", "land-2.png", "land-3.png"];
const InventoryCard: React.FC<inventoryProps> = ({tokenData, plotLength, scope}) => {
  const inventory = [
    { title: "inventory_4.png", scope: scope[0] },
    { title: "inventory_5.png", scope: scope[1] },
    { title: "inventory_7.png", scope: scope[2] },
    { title: "inventory_1.png", scope: scope[3] },
    { title: "inventory_2.png", scope: scope[4] },
    { title: "inventory_3.png", scope: scope[5] },
    { title: "inventory_8.png", scope: scope[6] },
  ];
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const handleNextClick = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % plotLength);
  };
  const handlePrevClick = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + plotLength) % plotLength);
  };
  const currentImageNumber = currentIndex + 1;
  return (
    <div className="flex flex-col space-y-5 p-5 w-full justify-center">
      <div className="flex w-full justify-center">
        <Image
          src={"/title.png"}
          width={100}
          height={100}
          alt="tasks.png"
          className="w-full h-auto"
        />
        <div className="absolute mt-4 ">
          <div className="flex text-center items-center w-full justify-center gap-5">
            <p className="text-white text-3xl font-bold">Your Inventory</p>
          </div>
        </div>
      </div>
      <div className="flex flex-col pb-24 space-y-5">
        <div
          className="relative flex p-5 w-full justify-center bg-cover bg-center"
          style={{ backgroundImage: "url(/table.png)", height: "300px" }}
        >
          <div className="flex flex-col gap-3 items-center justify-center w-full h-full relative">
            <span className="font-bold text-xl flex -mt-10 text-black">
              Plot: {currentImageNumber}/{plotLength}
            </span>
            <div className="flex items-center justify-between ">
              <Image
                src={`${"/"}${plot[currentIndex]}`}
                width={100}
                height={100}
                alt="seedling.png"
                className="w-[200px] h-auto"
              />
            </div>
            {/* <div className="bottom-0 left-0 w-full flex justify-center mb-8">
              <Image
                src="/btn_own.png"
                width={100}
                height={100}
                alt="btn-own.png"
                className="w-[140px] md:w-[500px] h-auto"
              />
            </div> */}
            <div className="absolute w-full top-1/3 pl-60 left-8">
              {
                plotLength > 1 &&
                <a onClick={(e) => { e.preventDefault(); handlePrevClick(); }}>
                  <Image
                    src="/arrow.png"
                    width={100}
                    height={100}
                    alt="arrow.png"
                    className=" w-[50px] h-auto rotate-180"
                  />
                </a>
              }
            </div>
            <div className="absolute w-full top-1/3 pr-60 right-8">
              {
                plotLength > 1 &&                
                <a onClick={(e) => { e.preventDefault(); handleNextClick(); }}>
                  <Image
                    src="/arrow.png"
                    width={100}
                    height={100}
                    alt="arrow.png"
                    className=" w-[50px] h-auto "
                  />
                </a>
              }
            </div>
          </div>
        </div>
        <div className="flex flex-col px-2 w-full justify-center">
          <div
            className="relative flex bg-cover bg-center flex-col items-center"
            style={{
              backgroundImage: "url(/table_2.png)",
              width: "100%",
              height: "100%",
              backgroundSize: "100% 100%",
            }}
          >
          <p className="mt-10 mb-5 font-bold text-center text-sm md:text-base text-black">Available Products</p>
            <div className="grid grid-cols-3 gap-2 pb-10">
              {inventory.map((value: any, index: number) => (
                <div key={index} className="relative flex flex-col items-center justify-center">
                  <Image
                    src={`/inventory/${value.title}`}
                    width={75}
                    height={75}
                    alt={value.title}
                    className="w-[80px] h-[120px]"
                  />
                  <p className="text-[#774c26] relative -mt-4 -ml-10 text-[10px] font-bold">{value.scope}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

type myLandType = {
  land: string;
  title: string;
  id: string;
  owned: boolean;
}
interface myLandProps{
  myLand: myLandType[];
}
let mylandList = [
  { title: "myLand_2.png" },
  { title: "myLand_10.png" },
  { title: "myLand_3.png" },
  { title: "myLand_9.png" },
  { title: "myLand_4.png" },
  { title: "myLand_8.png" },
  { title: "myLand_5.png" },
  { title: "myLand_7.png" },
];
const initialRewardTime = 0.05;

const MyLandCard: React.FC<myLandProps> = ({myLand}) => {

  return (
    <>
      <div className="flex flex-col space-y-5 p-5 w-full justify-center">
        <div className="flex w-full justify-center">
          <Image
            src={"/title.png"}
            width={100}
            height={100}
            alt="tasks.png"
            className="w-full h-auto"
          />
          <div className="absolute mt-4 ">
            <div className="flex text-center items-center w-full justify-center gap-5">
              <p className="text-white text-2xl font-bold">Plough Your land</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col space-y-5 pb-24">
          <div className="flex flex-col gap-3 px-2 w-full justify-center">
            {myLand.map((land: any, plotIndex: number) => (
              <div
                key={plotIndex}
                className="relative flex  bg-cover bg-center flex-col items-center"
                style={{
                  backgroundImage: "url(/table_2.png)",
                  width: "100%",
                  height: "100%",
                  backgroundSize: "100% 100%",
                }}
              >
                <div className="mt-10">
                  <div className="flex flex-col space-y-1">
                    <p className="font-bold text-center text-black">{land.title}</p>
                    <div className="grid items-center justify-center">
                      <a href={land.owned ? `/myland/${land.id}` : undefined}>
                        <Image
                          src={`/${land.land}`}
                          width={100}
                          height={100}
                          alt={land.land}
                          className="w-full h-auto"
                        />
                        {
                          land.owned === false ? (
                            <Image
                              src={`/key/key.png`}
                              width={23}
                              height={23}
                              alt="key.png"
                              className="relative -top-20 left-20"
                            />
                          ) : null
                        }
                      </a>
                    </div>
                    <div className="grid grid-cols-1 items-center gap-2 pb-10">
                      <div className="flex flex-col gap-2">
                        {mylandList.map((value: any, index: number) => {
                          if (index % 2 === 0) {
                            const nextValue = mylandList[index + 1]; // Get the next item in the list
                            return <RewardComponent key={index} isowned = {land.owned} index = {index} plotIndex={plotIndex} value = {value.title} nextValue = {nextValue.title} initialRewardTime={initialRewardTime} />;
                          }
                          return null; // Return null for odd indices
                        })}

                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

export {
  CardList,
  OtherCard,
  ReferralCard,
  TaskCard,
  TaskItemsCard,
  InventoryCard,
  MyLandCard,
};
