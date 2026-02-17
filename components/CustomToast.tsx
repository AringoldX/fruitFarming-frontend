'use client';
import React from 'react';
import { ToastContentProps } from 'react-toastify';

const CustomToast: React.FC<ToastContentProps> = () => {
  return (
    <div className='bg-cover bg-center' style={{ backgroundImage:'url("/message/message.png")', width:'100%', }}>
      <p>Custom toast message!</p>
      <button style={{ backgroundColor: 'transparent', border: 'none', color: 'lightblue' }}>
        Close
      </button>
    </div>
  );
};

export default CustomToast;