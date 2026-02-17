import Image from "next/image";
import Header from "./Header";
import { useRouter } from 'next/router';
import React, {useState} from "react";
import { authenticateUser, registryUser } from '@/pages/api/auth';
// import { useWeb3Modal } from "@web3modal/wagmi/react";
// import { useAccount, useWriteContract } from "wagmi";

let flag = true;
export default function First () {
    const router = useRouter();
    // const { open } = useWeb3Modal();
    // const account = useAccount();
  
    // const handleLogin = async (address: string) => {
        
    //     try {
    //         const { scopeList } = await authenticateUser(address);
    //         // Redirect or update UI after successful login
    //         router.push('/myland');
    //       } catch (err) {
    //         if (!flag) {
    //            const res = await registryUser(address);
               
    //             if (res === 'register') {
    //                 const { scopeList } = await authenticateUser(address);
    //                 // Redirect or update UI after successful login
    //                 router.push('/myland');
    //             }
    //         }
            
    //         // router.push('/shop');
    //       }
    // };

    // const dispHeroButton = () => {
    //     switch (account.status) {
    //       case "connecting":
    //         return '';
    //       case "disconnected":
    //         return '';
    //       case "connected":
    //         if (flag) {
    //             handleLogin(account.address)
    //             flag = false;
    //             return '';
    //         }
    //     }
    // };

    const byTelegram = () => {
        
        const token = localStorage.getItem('authToken');
        if (token) {
          // Validate token or use it as needed
          router.push('/myland');
        }
    }
    
    
    return (
    <div className="bg-[#C9DDA4] flex flex-col relative overflow-hidden">
        {/* <Header /> */}
        <div className="z-10 flex mt-[85px] w-full justify-center text-[50px] font-[800] my-10 md:my-[60px]">
            {/* <p>LOGO </p> */}
            <Image alt="/AdsLogo_b.png" src="/AdsLogo_b.png" className="rounded-full" width={175} height={175} />
        </div>
        <div className="relative pb-[285px]">
            <Image alt="fruits" src="/fruits.png" width="700" height="350" layout="responsive" />
            <div className="absolute top-[50px] md:top-[150px] setFullWidth h-[100vh]">
                <div className="relative">
                    <Image alt="ellipse" src="/ellipse.png" width="2000" height="400" layout="responsive" />
                    <div className="flex flex-col w-full items-center justify-center absolute top-[100px]">
                        <div className="w-5/6 text-[32px] font-[700]">
                            <p className="text-center text-black">
                                Welcome to Farm Adventure
                            </p>
                        </div>
                        <div className="w-5/6 text-[16px] font-[500]">
                            <p className="text-center text-black">
                                As a new player, you will receive a plot of land, a strawberry seedling, and three water cans to get started. Click {"Play Now"} to begin your adventure!
                            </p>
                        </div>
{/* 
    Start connection using wallet

                        <button onClick={() => {open();}}>
                            {dispHeroButton()}
                            <Image className="my-[15px] animate-bounce" alt="start" src="/btn_play.png" width="200" height="50"></Image>
                        </button>
    End 
 */}
{/* Start connection using telegram bot */}
                        <button onClick={() => {byTelegram()}}>
                            <Image className="my-[15px] animate-bounce" alt="start" src="/btn_play.png" width="200" height="50"></Image>
                        </button>
{/* End */}
                    </div>
                </div>
            </div>
        </div>
    </div>
    );
}