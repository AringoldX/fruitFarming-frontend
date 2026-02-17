// export interface ShowPromiseResult {
//   done: boolean;
//   description: string;
//   state: 'load' | 'render' | 'playing' | 'destroy';
//   error: boolean;
// }
export interface ShowPromiseResult {
  error: boolean;
  done: boolean;
  state: string;
  description: string;
}
type BannerType = 'RewardedVideo' | 'FullscreenMedia';

interface AdsgramInitParams {
  blockId: string;
  debug?: boolean;
  debugBannerType?: BannerType;
}

type EventType = 'onReward' | 'onStart' | 'onSkip' | 'onBannerNotFound' | 'onError';
type HandlerType = () => void;

export interface AdController {
  show(): Promise<ShowPromiseResult>;
  addEventListener(event: EventType, handler: HandlerType): void;
  removeEventListener(event: EventType, handler: HandlerType): void;
  destroy(): void;
}

export interface AdsgramError {
  error: boolean;
  done: boolean;
  state: string;
  description: string;
}

declare global {
    interface Window {
      Adsgram?: {
        init(params: AdsgramInitParams): AdController;
      };
    }
}