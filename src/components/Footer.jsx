import Link from 'next/link'
import React from 'react'

const Footer = () => {
  return (
    <footer className='border-t hidden md:block overflow-hidden border-zinc-200 dark:border-zinc-900 bg-zinc-50 dark:bg-black py-4 transition-colors duration-300'>
        <div className='container mx-auto px-6'>
            <div className='flex flex-col  justify-between gap-8flex  items-center md:items-center text-center md:text-left'>
                <span className='text-zinc-500 dark:text-zinc-600 text-[10px] font-black uppercase tracking-widest mb-1'>
                    Loyiha asoschisi
                </span>
                <div className='flex item-center  gap-3'>
                    <Link href='https://www.instagram.com/usm0nov_1712/' target='_blank' className=' hover:underline transition-all text-sm'>
                        usm0nov_1712    
                    </Link>
                     <Link href='https://t.me/anvarbek_lich1712' target='_blank' className='hover:underline transition-all text-sm'>
                        anvarbek_lich1712
                    </Link>
                </div>
            </div>

            <div className='mt-3 pt-4 border-t border-zinc-200 dark:border-zinc-900/50 flex flex-col md:flex-row justify-center items-center gap-4'>
                <p className='text-zinc-400 dark:text-zinc-700 text-center text-[10px] font-black uppercase tracking-[0.4em]'>
                    © 2026 Barcha huquqlar himoyalangan.
                </p>
            </div>
        </div>
    </footer>
  )
}

export default Footer