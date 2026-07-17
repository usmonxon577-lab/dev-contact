'use client'
import { BiSun } from "react-icons/bi"; 
import { BiUserCircle } from "react-icons/bi";
import { AiFillHeart } from "react-icons/ai";
import { AiOutlineShoppingCart } from "react-icons/ai";
import Link from 'next/link';
import React from 'react'

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center text-white px-8 py-4 bg-black dark:bg-zinc-950/70 backdrop-blur-xl mx-auto text-xl font-semibold shadow-md border-b border-gray-800 ">
           <Link href='/' className="flex items-center gap-2 group cursor-pointer">
            <div className="text-4xl px-2.5 text-blackw-8 h-8 bg-zinc-900 dark:bg-white rounded flex items-center justify-center transition-transform group-hover:rotate-12">
                <span className="text-white dark:text-black font-bold text-lg">D</span>
            </div>
            <span className="text-xl font-bold tracking-tighter italic text-zinc-900 dark:text-white transition-colors group-hover:text-zinc-600 dark:group-hover:text-zinc-300">Dev Contact</span>
           </Link>





            <div className="flex space-x-6 m-0 p-0 items-center ">
            <Link href='/#hero' className=" text-gray-400 cursor-pointer hover:text-white text-sm transition-all">
                Asosiy
            </Link>
                <Link href='/#why_us' className=" text-gray-400 cursor-pointer hover:text-white text-sm transition-all">
                Nega Biz?
            </Link>
            <Link href='/#chance' className=" text-gray-400 cursor-pointer hover:text-white text-sm transition-all">
                Imkoniyatlar
            </Link>
            <Link href='/#contact' className=" text-gray-400 cursor-pointer hover:text-white text-sm transition-all">
                Bog'lanish
            </Link>
            </div>
            <div className="flex gap-5 items-center">
            <BiSun className="text-yellow-400" />
            <Link href="https://t.me/DevContactMessage_bot?start=from_site" target="_blank">
                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive h-9 px-4 py-2 has-[>svg]:px-3 bg-zinc-900 dark:bg-white cursor-pointer text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-95 transition-all rounded-full font-semibold">
                    Botga o'tish
                </button>
            </Link>
            </div>
        </nav>
    );
}

export default Navbar