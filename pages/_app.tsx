import "@/styles/globals.css";
import Head from 'next/head';
import React, { useEffect, useState } from "react";
import type { AppProps } from "next/app";
import { startTokenRefresh } from "./api/auth";
import BackgroundAudio from '../components/audio/BackgroundAudio';
import { useRouter } from 'next/router';
import Script from 'next/script';
import { Analytics } from '@vercel/analytics/next';

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();

  // Ensure the code below only runs on the client-side
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const { startapp } = router.query;
      if (typeof startapp === 'string') {
        localStorage.setItem('authToken', startapp);
        router.replace('/');
        startTokenRefresh(); // Start token refresh immediately after login
      }

      const token = localStorage.getItem('authToken');
      if (token) {
        startTokenRefresh();
        const interval = setInterval(() => {
          startTokenRefresh();
        }, 300000); // 30 minutes in milliseconds
        return () => clearInterval(interval);
      }
    }
  }, [router.query]);
  return (
    <>
    {/* <Web3ModalProvider initialState={initState}> */}
      <Script
        src="https://sad.adsgram.ai/js/sad.min.js"
        strategy="afterInteractive"
        onLoad={() => console.log('AdsGram SDK Loaded')}
      />
      <BackgroundAudio />
      <Component {...pageProps} />
      <Analytics />
    {/* </Web3ModalProvider> */}
    </>
  );
}
