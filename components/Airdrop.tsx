"use client";

import React, { useState, useEffect } from "react";
import Header from "./Header";
import Footer from "./Footer";

const Airdrop = () => {
  return (
    <div className="bg-[#D7E9B6] flex flex-col w-full h-full">
    {/* <Header /> */}
    <div className="flex w-full fixed bottom-0 left-0">
      <Footer />
    </div>
  </div>
  )
}

export default Airdrop