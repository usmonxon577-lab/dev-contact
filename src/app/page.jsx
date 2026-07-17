import { AiOutlineSafety } from "react-icons/ai"; 
import { BiBookOpen } from "react-icons/bi"; 
import { IoMdPaperPlane } from "react-icons/io";
import { FiUsers } from "react-icons/fi";
import { MdOutlineDashboard } from "react-icons/md";
import { CgSmartphone } from "react-icons/cg";
import { BiRightArrowAlt } from "react-icons/bi";
import Navbar from '@/components/Navbar'
import Link from 'next/link'
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
   const Home = () => {
    
  
  return (
    <div className=" scroll-smooth">
      <Navbar />

      <section id="hero" className='container px-20 mx-auto pt-24 mt-12'>
        <div className='flex flex-col sm:flex-row gap-5 justify-center items-center'>
          <span className='inline-flex items-center justify-center rounded-full border text-xs font-medium w-fit whitespace-nowrap shrink-0 [&>svg]:size-3 gap-1 [&>svg]:pointer-events-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive transition-[color,box-shadow] overflow-hidden [a&]:hover:bg-accent [a&]:hover:text-accent-foreground mb-6 border-zinc-300 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 px-4 py-1 animate-pulse bg-zinc-50 dark:bg-zinc-900/50'>
            Xavfsiz va Tartibli Ta'lim Muhiti
          </span>
        </div>

        <div>
          <h1 className='text-6xl text-center font-extrabold tracking-tight mb-8 bg-linear-to-b from-zinc-900 to-zinc-600 dark:from-white dark:to-zinc-400 bg-clip-text text-transparent leading-tight'>
            Endi uyga vazifalarni toprishda telegram shart emas!
          </h1>
          <p className='text-zinc-600 text-center dark:text-zinc-400 text-[16px] md:text-xl max-w-2xl mx-auto mb-12 leading-relaxed'>
            8-12 yoshli o'quvchilar uchun Telegramsiz, xavfsiz va o'qituvchi bilan to'g'ridan-to'g'ri bog'lanish imkoniyati.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-5 justify-center">
          <Link href="/vazifaYuborish">
            <button   className="inline-flex items-center justify-center gap-2 whitespace-nowrap disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive has-[>svg]:px-4 cursor-pointer bg-zinc-900 dark:bg-white text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-95 transition-all h-14 px-10 text-md font-bold rounded-xl shadow-lg">
              Vazifa yuborish <BiRightArrowAlt />
            </button>
          </Link>

          <Link href="/eslatmalar">
            <button className="inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive border bg-background shadow-xs hover:text-accent-foreground dark:bg-input/30 has-[>svg]:px-4 cursor-pointer border-zinc-300 dark:border-zinc-800 text-zinc-900 dark:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 active:scale-95 transition-all h-14 px-10 text-md rounded-xl">
              Eslatmalarni ko'rish
            </button>
          </Link>
        </div>
      </section>




      {/* 2-section */}



      <section id="why_us" className="py-24 mt-40 bg-zinc-50 dark:bg-zinc-950 border-y border-zinc-200 dark:border-zinc-900 transition-colors duration-300" >
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center mb-16 ">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 italic text-zinc-900 dark:text-white">
              Nega aynan Dev Contact?
            </h2>
            <p className="text-zinc-600 dark:text-zinc-500 leading-relaxed text-lg">
              Ko'pgina ota-onalar 8-12 yoshli farzandlariga shaxsiy telefon berishni xohlashmaydi va o'quvchi uyga vazifani qanday yuborishni bilmaydi. Biz bu muammoni hal qildik.
            </p>
          </div>


          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center italic">
            <div className="space-y-8">
              <div className="flex gap-4 group">
                <div className="w-12 h-12 shrink-0 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                  <CgSmartphone className="text-2xl" />
                </div>
                <div>
                  <h2 className="text-xl font-bold mb-2 text-zinc-900 dark:text-white">
                    Telefon talab etilmaydi
                  </h2>
                  <p className="text-zinc-600 dark:text-zinc-500 text-sm">
                    O'quvchi har qanday qurilmadan (kompyuter, planshet) foydalanib vazifasini yubora oladi.
                  </p>
                </div>
              </div>


              <div className="flex gap-4 group">
                <div className="w-12 h-12 shrink-0 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                  <MdOutlineDashboard className="text-3xl" />
                </div>
                <div>
                  <h2 className="text-xl font-bold mb-2 text-zinc-900 dark:text-white">
                    Tartibli nazorat
                  </h2>
                  <p className="text-zinc-600 dark:text-zinc-500 text-sm">
                    Vazifalar Telegram guruhda aralashib ketmaydi, har bir guruh uchun alohida vazifalarga yopiq kanal yaratiladi.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-8 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 shadow-xl dark:shadow-2xl relative overflow-hidden group transition-colors">
              <div className="absolute top-0 right-0 p-4 text-zinc-200 dark:text-white opacity-20 dark:opacity-10 transition-opacity">
                <FiUsers className="lucide lucide-users w-32 h-32" />
              </div>
              <div className="relative z-10 text-xl font-medium leading-relaxed text-zinc-800 dark:text-zinc-100">
                <h2>
                  "Farzandim darslarini yuborishi uchun unga Telegram ochib berishim shart emasligidan xursandman. Dev Contact — biz qidirgan yechim."
                </h2>
                <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-500">
                  — Bir ota-onaning fikri
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>










      {/* 3-section */}





      <section id="chance" className="py-24 bg-white dark:bg-black transition-colors duration-300">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="flex px-3">
              <div className="flex flex-col gap-6 rounded-xl border py-6 bg-zinc-50 dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white hover:scale-105 cursor-pointer transition-all group shadow-sm">
                <div className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6">



                  <div className="w-12 h-12 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:rotate-6">
                    <IoMdPaperPlane className="lucide lucide-send w-6 h-6" />
                  </div>
                  <h2 className="leading-none dark:text-white font-bold">
                    Tezkor Yuboruv
                  </h2>
                </div>
                <div className="px-6 text-zinc-600 dark:text-zinc-400">
                  <p>
                    Fayllar va xabarlarni o' qituvchingizga hech qanday akkauntsiz, bir necha soniyada yetkazib bering.
                  </p>
                </div>
              </div>
            </div>






            <div className="flex px-3">
              <div className="flex flex-col gap-6 rounded-xl border py-6 bg-zinc-50 dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white hover:scale-105 cursor-pointer transition-all group shadow-sm">
                <div className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6">
                  <div className="w-12 h-12 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:rotate-6">
                    <BiBookOpen  className="lucide lucide-send w-6 h-6" />
                  </div>
                  <h2 className="leading-none dark:text-white font-bold">
                      Maxsus eslatmalar
                  </h2>
                </div>
                <div className="px-6 text-zinc-600 dark:text-zinc-400">
                  <p>
                  Ustozingiz bergan maxsus ID raqami orqali uyga vazifalar va muhim e'lonlarni osonlikcha toping.
                  </p>
                </div>
              </div>
            </div>





           <div className="flex px-3">
              <div className="flex flex-col gap-6 rounded-xl border py-6 bg-zinc-50 dark:bg-zinc-900/50 border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-white hover:scale-105 cursor-pointer transition-all group shadow-sm">
                <div className="@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-2 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6">
                  <div className="w-12 h-12 bg-zinc-900 dark:bg-white text-white dark:text-black rounded-lg flex items-center justify-center mb-4 transition-transform group-hover:rotate-6">
                    <AiOutlineSafety className="lucide lucide-send w-6 h-6" />
                  </div>
                  <h2 className="leading-none dark:text-white font-bold">
                   Xavfsiz Muhit
                  </h2>
                </div>
                <div className="px-6 text-zinc-600 dark:text-zinc-400">
                  <p>
                   Faqat o'qituvchi va o'quvchi aloqasi. Begonalar va reklamalardan xoli xavfsiz ta'lim platformasi.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      <Contact/>

      <Footer/>
    </div>
  )
}

export default Home