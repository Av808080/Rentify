"use client"
import { useState } from 'react'
import Image from 'next/image'

const Slider = ({ imageUrls = [] }: { imageUrls: string[] }) => {
    const [step, setStep] = useState(0)
    const numberOfImages = imageUrls.length

    return (
        <div className='flex gap-2.5 relative h-80 mt-6 mb-8 overflow-hidden '>
            <button className='absolute top-[50%] right-2 bg-gray-800/75 w-10 h-10 rounded-full flex justify-center items-center cursor-pointer'
                onClick={() => setStep(s => s + 1)} title='تصویر بعدی'>
                <Image src='/svgs/right-arrow.svg' width={24} height={24} alt='تصویر بعدی' />
            </button>
            {numberOfImages >= 2 ? <Image src={imageUrls.at((step+1) % numberOfImages) || "/svgs/no-camera.svg"} alt='' width={260} height={180} className='sm:block hidden flex-1/3 object-center object-cover rounded-r-xl' /> : <div className="flex-1/3"></div>}
            {numberOfImages >= 1 ? <Image src={imageUrls.at((step ) % numberOfImages) || "/svgs/no-camera.svg"} alt='' width={260} height={180} className=' flex-1/3 object-center object-cover rounded-xl sm:rounded-r-none' /> : <div className="flex-1/3"></div>}
            {numberOfImages >= 3 ? <Image src={imageUrls.at((step -1) % numberOfImages) || "/svgs/no-camera.svg"} alt='' width={260} height={180} className='lg:block hidden flex-1/3 object-center object-cover rounded-l-xl' /> : <div className="flex-1/3"></div>}
            <button className='absolute top-[50%] bg-gray-800/75 left-2 rotate-180 w-10 h-10 rounded-full flex justify-center items-center cursor-pointer'
                onClick={() => setStep(s => s - 1)} title='تصویر قبلی' >
                <Image src='/svgs/right-arrow.svg' width={24} height={24} alt='تصویر قبلی' />
            </button>
        </div>
    )
}

export default Slider