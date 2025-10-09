import React from 'react'
import Input from '../ui/Input'
import Image from 'next/image'
import Map from '../map'

const ContactUs = () => {
    return (
        <main>
            <div className='my-6'>
                <h1 className='text-center text-3xl font-bold my-2'>تماس با ما</h1>
                <p className='text-cyan-800 text-center px-2'>ما از اینکه شما را در جمع خود داریم بسیار خوشحالیم :)</p>
            </div>
            <section className='flex flex-col gap-4 xl:gap-12 lg:flex-row lg:items-center'>
                <form action="" className='grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-6 flex-1 p-4'>
                    <Input label='نام' name='firstName' />
                    <Input label='نام خانوادگی' name='lastName' />
                    <Input label='ایمیل' name='email' />
                    <Input label='شماره موبایل' name='phone' />
                    <textarea className=' border border-gray-600 rounded-lg outline-0 px-4 py-2 resize-none focus:border-primary sm:col-span-2' rows={8} placeholder='پیام خود را اینجا بنویسید ...' />
                    <button className='text-white bg-primary hover:bg-primary/90 duration-200 py-2 rounded-lg cursor-pointer sm:col-span-2'>ارسال پیام</button>
                </form>
                <Image src='/svgs/contact-us.svg' alt='' width={496} height={463} className='flex-1 lg:w-[496px] lg:h-[463px] p-4 w-full' />
            </section>
            <div className='grid max-[700px]:grid-cols-1 gap-8 grid-cols-3 my-12'>
                <article className='flex flex-col gap-4 items-center '>
                    <Image src='/svgs/clock2.svg' alt='' width={80} height={80} />
                    <h3 className='text-xl font-bold'> ساعت کاری</h3>
                    <p className='text-gray-400 text-center'>از ۸ صبح الی ۸ شب آماده خدمات رسانی به شما هستیم</p>
                </article>

                <article className='flex flex-col gap-4 items-center'>
                    <Image src='/svgs/email2.svg' alt='' width={80} height={80} />
                    <h3 className='text-xl font-bold'> ایمیل</h3>
                    <p className='text-gray-500 text-center'>rentify@gmail.com</p>

                </article>
                <article className='flex flex-col gap-4 items-center'>
                    <Image src='/svgs/location2.svg' alt='' width={80} height={80} />
                    <h3 className='text-xl font-bold'> آدرس</h3>
                    <p className='text-gray-500 text-center'>تهران - بلوار جنت آباد جنوبی
                        مجتمع سمرقند - طبقه سوم - پلاک ۸</p>
                </article>
            </div>
            <div className='w-full h-52 mb-8 shadow-md shadow-slate-400 rounded-lg border border-gray-300'>
                <Map lat={35.7474} lng={51.3035} zoom={16} />
            </div>

        </main>
    )
}

export default ContactUs