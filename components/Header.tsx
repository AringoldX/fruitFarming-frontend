import Image from "next/image";
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


export default function Header () {
    return (
        <>
            <div className="flex flex-row w-full px-4 md:px-20 font-[700] text-[15px] justify-between py-3">
                <div>9:41</div>
                <div className="flex flex-row items-center gap-2 setHeight20">
                    <svg xmlns="http://www.w3.org/2000/svg" width={28} height={20} viewBox="0 0 512 512"><path fill="#333333" d="M428.4 27.8v456.4h60.9V27.8zM327 168.2v316h60.8v-316zM225.4 273.6v210.6h61V273.6zM124 343.8v140.4h60.9V343.8zM22.67 394.9v89.3h60.84v-89.3z"></path></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24"><path fill="#333333" d="m6.35 15.35l-2.1-2.15q1.55-1.55 3.55-2.375T12 10t4.213.838t3.537 2.412l-2.1 2.1q-1.125-1.125-2.588-1.737T12 13t-3.062.613T6.35 15.35M2.1 11.1L0 9q2.375-2.425 5.488-3.713T12 4t6.513 1.288T24 9l-2.1 2.1q-1.975-1.975-4.538-3.037T12 7T6.637 8.063T2.1 11.1M12 21l-3.525-3.55q.7-.7 1.613-1.075T12 16t1.913.375t1.612 1.075z"></path></svg>
                    <svg xmlns="http://www.w3.org/2000/svg" width={28} height={28} viewBox="0 0 24 24"><path fill="#333333" d="M3.12 17.6A3.12 3.12 0 0 1 0 14.48V8.72A3.12 3.12 0 0 1 3.12 5.6h16.011a3.12 3.12 0 0 1 3.12 3.12v5.76a3.12 3.12 0 0 1-3.12 3.12zM1.108 8.72v5.76a2.01 2.01 0 0 0 2.011 2.01h16.012a2.01 2.01 0 0 0 2.009-2.01V8.72a2.01 2.01 0 0 0-2.009-2.01H3.119c-1.11 0-2.01.9-2.011 2.01m2.679 6.4a1.31 1.31 0 0 1-1.307-1.308V9.385a1.31 1.31 0 0 1 1.305-1.31h14.678a1.31 1.31 0 0 1 1.311 1.31v4.427a1.316 1.316 0 0 1-1.311 1.308zm18.87-5.41a2 2 0 0 1 .014 3.773l-.014.004z"></path></svg>
                </div>
            </div>
            <ToastContainer
                position="top-center"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />
        </>
    );
}