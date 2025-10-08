import Image from 'next/image'

const HowItWorks = () => {
    return (
        <section className='my-20 px-4'>
            <h2 className='font-bold text-3xl text-center my-12'>
                <span className='text-primary'> رنتی فای </span>
                چگونه کار می کند؟
            </h2>
            <div className='grid  grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-20 gap-y-10'>
                <div className='flex flex-col gap-2 items-center'>
                    <Image src='/svgs/ourworkstep1.svg' alt='' width={130} height={112} />
                    <h4 className='text-lg font-bold'>جستجو</h4>
                    <p className='text-gray-600 text-center'>ملک مورد علاقه‌‌ی خود را
                        پیدا کنید</p>
                </div>
                <div className='flex flex-col gap-2 items-center'>
                    <Image src='/svgs/ourworkstep2.svg' alt='' width={130} height={112} />
                    <h4 className='text-lg font-bold'>برنامه بازدید</h4>
                    <p className='text-gray-600 text-center'>زمان خود را برای بازدید از ملکتان
                        مشخص کنید </p>
                </div>
                <div className='flex flex-col gap-2 items-center'>
                    <Image src='/svgs/ourworkstep3.svg' alt='' width={130} height={112} />
                    <h4 className='text-lg font-bold'>بازدید از ملک</h4>
                    <p className='text-gray-600 text-center'>ملک خود را در زمان مشخص کرده
                        بازدید کنید</p>
                </div>
                <div className='flex flex-col gap-2 items-center'>
                    <Image src='/svgs/ourworkstep4.svg' alt='' width={130} height={112} />
                    <h4 className='text-lg font-bold'>نهایی کردن معامله</h4>
                    <p className='text-gray-600 text-center'>به کمک مشاورین املاک ما
                        معامله‌ی خود را نهایی کنید</p>
                </div>
            </div>
            
        </section>
    )
}

export default HowItWorks