import React from "react";
import { useWeb3Modal } from "@web3modal/wagmi/react";
import { useAccount } from "wagmi";

export default function ConnectButton() {
  const { open } = useWeb3Modal();
  const account = useAccount();
  const dispHeroButton = () => {
    switch (account.status) {
      case "connecting":
        return (
          <svg className="h-6 w-6 animate-spin m-auto" viewBox="0 0 100 100">
            <circle
              fill="none"
              strokeWidth="10"
              className="stroke-current opacity-40"
              cx="50"
              cy="50"
              r="40"
            />
            <circle
              fill="none"
              strokeWidth="10"
              className="stroke-current"
              strokeDasharray="250"
              strokeDashoffset="210"
              cx="50"
              cy="50"
              r="40"
            />
          </svg>
        );
      case "disconnected":
        return "Wallet Connect";
      case "connected":
        return (
          account.address.substring(0, 5) +
          "..." +
          account.address.substring(
            account.address.length - 5,
            account.address.length
          )
        );
    }
  };
  return (
    <div>
      <button
        className="absolute top-14 right-4 border shadow-xl rounded-lg"
        onClick={() => {
          open();
        }}
      >
        {dispHeroButton()}
        {account.status === "connecting" ? (
          <p className="m-auto"></p>
        ) : (
          ""
        )}
      </button>
    </div>
  );
}
