import { IoIosArrowForward } from "react-icons/io";
import Footer from '@/components/Footer'
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import React from 'react'

const Eslatmalar = () => {
    return (
        <div>
            <Navbar />
            <div className='flex flex-col grow py-4 my-20 '>
                <div className='w-full max-w-[1300px] mx-auto px-4'>
                    <div className='grow flex gap-5 flex-col  '>
                        <div className='flex items-end justify-between w-full'>
                            <div className='flex-1'>
                                <div className='mb-3 md:mb-6 '>
                                    <div className='text-muted-foreground flex flex-wrap items-center gap-1.5 text-sm break-words sm:gap-2.5'>
                                        <Link href="/" className='inline-flex items-center gap-1.5 text-gray-400 hover:text-white cursor-pointer'>
                                            Asosiy sahifaga qaytish
                                        </Link>
                                        <IoIosArrowForward className="lucide lucide-chevron-right" />
                                        <p className="text-foreground font-normal text-[12px] md:text-[14px]">
                                            Eslatmalar sahifasi
                                        </p>
                                    </div>
                                </div>
                                <h2 className="text-xl md:text-2xl font-bold mb-5">Eslamatni Id orqali qidiring:</h2>
                                <div className="flex gap-4 flex-1">
                                    <input type="text"  className="file:text-foreground placeholder:text-muted-foreground border-gray-700 selection:bg-primary selection:text-primary-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive max-w-100" placeholder="id ni kiriting:" />

                                    <button className="inline-flex items-center justify-center gap-2 bg-white text-black hover:bg-gray-200 whitespace-nowrap rounded-md text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 has-[>svg]:px-3 cursor-pointer">
                                        Qidirish
                                    </button>
                                </div>
                            </div>



                            <div className='hidden md:block'>
                                <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-md text-black bg-white text-sm font-medium transition-all disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive bg-primary text-primary-foreground hover:bg-primary/90 h-9 px-4 py-2 has-[>svg]:px-3 cursor-pointer active:scale-90 duration-150">
                                    Eslatma qo'shish +
                                </button>
                            </div>
                        </div>

                        <div>
                            <div className="grow flex flex-col h-full mt-2.5">
                                <div className="bg-card text-card-foreground flex-col gap-6 rounded-xl border border-gray-700  py-6 shadow-sm h-75 flex items-center justify-center">
                                    Eslatma topilmadi!
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <Footer />
        </div>
    )
}

export default Eslatmalar