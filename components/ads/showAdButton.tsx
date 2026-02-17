"use client";

import { useCallback, ReactElement } from 'react';
import { useAdsgram } from './useAdsgram'; // Ensure the path is correct

interface ShowPromiseResult {
  error: boolean;
  done: boolean;
  state: string;
  description: string;
}

export function ShowAdButton(): ReactElement {
  const onReward = useCallback(() => {
    alert('Reward granted!');
  }, []);

  const onError = useCallback((result: ShowPromiseResult) => {
    alert(`Ad Error: ${JSON.stringify(result, null, 4)}`);
  }, []);

  // Ensure the blockId matches your actual Adsgram block ID
  const showAd = useAdsgram({ blockId: '5126', onReward, onError });

  return (
    <button onClick={showAd} className="bg-blue-500 text-white px-4 py-2 rounded">
      Show Ad
    </button>
  );
}
