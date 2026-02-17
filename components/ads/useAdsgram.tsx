"use client";

import { useCallback, useEffect, useRef, useState } from 'react';
import type { AdController, ShowPromiseResult, AdsgramError } from './adsgram';

export interface useAdsgramParams {
  blockId: string;
  onReward: () => void;
  onError?: (result: ShowPromiseResult) => void;
}

export function useAdsgram({ blockId, onReward, onError }: useAdsgramParams): () => Promise<void> {
  const AdControllerRef = useRef<AdController | undefined>(undefined);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);

  useEffect(() => {
    // Dynamically load Adsgram script if not already available
    const loadScript = () => {
      const script = document.createElement('script');
      script.src = 'https://sad.adsgram.ai/js/sad.min.js';
      script.async = true;
      script.onload = () => {
        setIsScriptLoaded(true);
        AdControllerRef.current = window.Adsgram?.init({ blockId, debug: true, debugBannerType: 'FullscreenMedia' });
      };
      script.onerror = () => {
        console.error('Failed to load Adsgram script');
      };
      document.body.appendChild(script);
    };

    if (!window.Adsgram) {
      loadScript();
    } else {
      // If the Adsgram script is already loaded, initialize the controller
      setIsScriptLoaded(true);
      AdControllerRef.current = window.Adsgram?.init({ blockId, debug: true, debugBannerType: 'FullscreenMedia' });
    }

    return () => {
      // Cleanup the script if necessary
      const adsgramScript = document.querySelector('script[src="https://sad.adsgram.ai/js/sad.min.js"]');
      if (adsgramScript) {
        document.body.removeChild(adsgramScript);
      }
    };
  }, [blockId]);

  return useCallback(async () => {
    if (!isScriptLoaded) {
      onError?.({
        error: true,
        done: false,
        state: 'load',
        description: 'Adsgram script not loaded',
      });
      return;
    }

    if (AdControllerRef.current) {
      AdControllerRef.current
        .show()
        .then(() => {
          // User watched ad till the end
          onReward();
        })
        .catch((result: ShowPromiseResult) => {
          // Error during ad playback or ad was skipped
          onError?.(result);
        });
    } else {
      onError?.({
        error: true,
        done: false,
        state: 'init',
        description: 'Adsgram controller not initialized',
      });
    }
  }, [isScriptLoaded, onError, onReward]);
}
