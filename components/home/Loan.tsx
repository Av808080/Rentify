import Image from 'next/image'

const Loan = () => {
  return (
    <div className='bg-neutral-800 flex flex-col-reverse md:flex-row rounded-xl items-center my-8 mt-12 pb-8 md:pb-0'>
                <div className='flex-1 px-6 flex flex-col gap-4 items-center'>
                    <h3 className='text-white font-bold text-2xl sm:text-3xl text-center'>برای دریافت وام رهن خانه کلیک کنید</h3>
                    <p className='text-gray-400 text-center'>دریافت وام با کم‌ترین بهره و سریع ترین زمان ممکن</p>
                    <button title='به زودی ...' className='px-6 py-2 cursor-pointer bg-primary text-white rounded-lg hover:bg-primary/90 duration-200'>اطلاعات بیشتر ...</button>
                </div>
                <Image className='flex-1 w-[570px] h-80 ' src='/svgs/loan.svg' alt='' width={570} height={320} />

            </div>
  )
}

export default Loan