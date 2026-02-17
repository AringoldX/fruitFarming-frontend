import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import { fetchSetBonusData } from '@/pages/api/api';
import { toast } from 'react-toastify';

const TIMER_KEY = 'rewardTimerState';
const END_TIME_KEY = 'rewardEndTime';

interface RewardProgressBarProps {
  initialRewardTime: number; // Initial reward time in hours
  index: number;
  plotIndex: number;
  value: string;
  nextValue: string;
  isowned: boolean;
}

const RewardProgressBar: React.FC<RewardProgressBarProps> = ({ initialRewardTime, isowned, index, plotIndex, value, nextValue }) => {
  const [timeRemaining, setTimeRemaining] = useState<number>(0);
  const [isRewardAvailable, setIsRewardAvailable] = useState<boolean>(false);
  const [label, setLabel] = useState<string>('');
  const END_TIME_KEY = 'rewardEndTime_' + plotIndex.toString() + '_' + index.toString();
  const REWARD_AVAILABLE_KEY = 'isRewardAvailable_' + plotIndex.toString() + '_' + index.toString();
  useEffect(() => {
    const storedEndTime = localStorage.getItem(END_TIME_KEY);
    const storedIsRewardAvailable = localStorage.getItem(REWARD_AVAILABLE_KEY);
    const currentTime = Date.now();

    if (storedEndTime) {
      const endTime = parseInt(storedEndTime, 10);
      const remainingTime = Math.max(0, (endTime - currentTime) / 1000); // Convert ms to seconds

      if (remainingTime <= 0) {
        setIsRewardAvailable(true);
        setTimeRemaining(0);
        localStorage.setItem(REWARD_AVAILABLE_KEY, 'true');
      } else {
        setIsRewardAvailable(false);
        setTimeRemaining(remainingTime);
      }
    } else {
      const newEndTime = currentTime + initialRewardTime * 3600000; // Convert hours to ms
      localStorage.setItem(END_TIME_KEY, newEndTime.toString());
      setTimeRemaining(initialRewardTime * 3600); // Convert hours to seconds
    }
    if (storedIsRewardAvailable === 'false') {
      setIsRewardAvailable(false);
    }
  }, [initialRewardTime]);

  // useEffect(() => {
  //   if (timeRemaining <= 0) {
  //     setIsRewardAvailable(true);
  //     localStorage.setItem(REWARD_AVAILABLE_KEY, 'true');
  //     return;
  //   }

  //   const timer = setInterval(() => {
  //     setTimeRemaining(prev => {
  //       if (prev <= 1) {
  //         clearInterval(timer);
  //         setIsRewardAvailable(true);
  //         localStorage.setItem(REWARD_AVAILABLE_KEY, 'true');
  //         return 0;
  //       }
  //       return prev - 1; // Decrement by 1 second
  //     });
  //   }, 1000); // Update every second

  //   return () => clearInterval(timer);
  // }, [timeRemaining]);
  useEffect(() => {
    if (timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            clearInterval(timer);
            setIsRewardAvailable(true);
            localStorage.setItem(REWARD_AVAILABLE_KEY, 'true');
            return 0;
          }
          return prev - 1; // Decrement by 1 second
        });
      }, 1000); // Update every second
  
      return () => clearInterval(timer);
    }
  }, [timeRemaining]);

  useEffect(() => {
    switch (index) {
      case 0:
        setLabel('strawberry');
        break;
      case 2:
        setLabel('apple');
        break;
      case 4:
        setLabel('pear');
        break;
      case 6:
        setLabel('watering');
        break;
    
      default:
        break;
    }
  }, [index]);

  const handleGetReward = useCallback(() => {
    if (isRewardAvailable) {
      const newEndTime = Date.now() + initialRewardTime * 3600000;
      setTimeRemaining(initialRewardTime * 3600);
      setIsRewardAvailable(false);

      localStorage.setItem(END_TIME_KEY, newEndTime.toString());
      localStorage.setItem(REWARD_AVAILABLE_KEY, 'false');
      fetchSetBonusData(label, "1");
      toast.success("Successful");
    }
  }, [isRewardAvailable, initialRewardTime]);

  const progress = ((initialRewardTime * 3600 - timeRemaining) / (initialRewardTime * 3600)) * 100;
  return (
    <div className="relative items-center gap-5 flex flex-row">
      <div className="">
        <Image
          src={`/myLand/${value}`}
          width={125}
          height={125}
          alt={value}
          className='w-[125px] h-auto'
        />
        <div className="absolute w-[28%] h-auto -mt-[34px] ml-12 text-center">
          <div className="w-full bg-white relative h-5 rounded-r-full overflow-hidden">
            <div
              className={`${
                index === 0 ? 'bg-[#DB2852]' :
                index === 2 ? 'bg-[#D01929]' :
                index === 4 ? 'bg-[#F5E139]' :
                index === 6 ? 'bg-[#52DFE6]' :
                ''
              } h-full transition-width duration-1000 ease-linear`}
              style={{ width: `${progress}%` }}
            />
            <span className="absolute inset-0 flex justify-center items-center text-xs text-black">
              {
                isRewardAvailable === true && timeRemaining <= 0 ? label : formatTime(timeRemaining)
              }
            </span>
          </div>
        </div>
      </div>
      <div className="">
        {nextValue && (
          <button 
            disabled={!isRewardAvailable || isowned === false}
            onClick={handleGetReward}                                
          >
            <Image
              src={`/myLand/${nextValue}`}
              width={100}
              height={100}
              alt={nextValue}
              className={`${!isRewardAvailable ? 'opacity-60' : ''}`}
            />
            {!isRewardAvailable && (
              <div className="flex absolute -mt-[38px] right-0">
                <Image
                  src={`/key/key.png`}
                  alt="key"
                  width={15}
                  height={15}
                  className='w-[17px] h-[20px]'
                />
              </div>
            )}
          </button>
        )}
      </div>
    </div>
  );
};

const formatTime = (seconds: number) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  return `${hrs}h ${mins}m ${secs}s`;
};

export default RewardProgressBar;
