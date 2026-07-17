'use client'

import { useState } from "react"

const Contact = () => {
    const BOT_TOKEN = "8616237930:AAF1QvSXder8NDP6tKZ41OQ7yWWQJLYUwl0"
    const CHAT_ID = "7870730501"
    const [status, setStatus] = useState(false)

    // Funksiyaga message (xabar) ham qo'shildi
    const sendMessage = async (username, phone, message, formElement) => {
        setStatus(true);
        try {
            const res = await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    chat_id: CHAT_ID,
                    // Matn chiroyli ko'rinishga keltirildi
                    text: `🔔 Yangi xabar!\n\n👤 Ism: ${username}\n📞 Aloqa: ${phone}\n✉️ Xabar: ${message}`,
                })
            });

            if (!res.ok) {
                alert("Xatolik yuz berdi ❌");
            } else {
                alert("Xabaringiz muvaffaqiyatli yuborildi! ✅");
                formElement.reset(); // Xabar ketgandan keyin inputlarni tozalaydi
            }
        } catch (error) {
            alert("Tarmoqda xatolik yuz berdi ❌");
        } finally {
            setStatus(false);
        }
    }

    const handleSubmit = (e) => {
        e.preventDefault(); 

        const formData = new FormData(e.target);
        
        const username = formData.get("username");
        const phone = formData.get("phone");
        const message = formData.get("message"); 

        sendMessage(username, phone, message, e.target);
    }

    return (
        <section id="contact" className="py-36 md:py-24 overflow-y-hidden bg-white dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-900 transition-colors duration-300">
            <div className="container mx-auto px-4">
                <div className="max-w-2xl mx-auto bg-zinc-50 dark:bg-zinc-900 p-8 md:p-12 rounded-[2rem] border border-zinc-200 dark:border-zinc-800 shadow-xl dark:shadow-2xl">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold mb-4 italic text-zinc-900 dark:text-white transition-colors">
                            Biz bilan bog'laning
                        </h2>
                        <p className="text-zinc-600 dark:text-zinc-400">
                            Tizim haqida savollaringiz bormi? Ma'lumotlaringizni qoldiring.
                        </p>
                    </div>

                    <form onSubmit={handleSubmit}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase ml-1" >
                                    Ism va Familiya
                                </label>
                                <input name="username" type="text" className="border-gray-700 file:text-foreground placeholder:text-muted-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] mt-3" required placeholder="Kiriting.." />
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase ml-1" >
                                    Telegram / Tel
                                </label>
                                <input name="phone" type="text" className="border-gray-700 file:text-foreground placeholder:text-muted-foreground dark:bg-input/30 border-input h-9 w-full min-w-0 rounded-md border bg-transparent px-3 py-1 text-base shadow-xs transition-[color,box-shadow] outline-none md:text-sm focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] mt-3" required placeholder="@username yoki tel..." />
                            </div>
                        </div>

                        <div className="space-y-2 mt-7">
                            <label className="text-xs font-bold text-zinc-500 dark:text-zinc-400 uppercase ml-1">
                                Xabar
                            </label>
                            <textarea name="message" className="field-sizing-content min-h-16 w-full rounded-md border border-gray-700 bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm mt-3" required placeholder="Xabaringizni yozing..." ></textarea>
                        </div>

                        <div className="space-y-2 mt-7">
                            <button disabled={status} className="whitespace-nowrap text-sm disabled:pointer-events-none disabled:opacity-50 outline-none focus-visible:border-ring focus-visible:ring-ring/50 focus-visible:ring-[3px] px-4 py-2 w-full transition-all h-12 font-bold rounded-xl shadow-lg flex items-center justify-center gap-2 bg-zinc-900 dark:bg-white text-white dark:text-black hover:bg-zinc-800 dark:hover:bg-zinc-200 active:scale-95 cursor-pointer">
                                {status ? "Yuborilmoqda..." : "Xabarni yuborish"}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </section>
    )
}

export default Contact
