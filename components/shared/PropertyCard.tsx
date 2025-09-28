import Image from 'next/image'
import React from 'react'
import LikeButton from './like-button'
import { Property } from '@prisma/client'
import { formatTime } from '@/helper/formatTime'

const PropertyCard = ({advertisement:ad , isSaved}:{advertisement:Property , isSaved:boolean}) => {
    return (
        <article key={ad.id} className='relative ring ring-gray-300 rounded-lg shadow-md shadow-gray-500'>
            <LikeButton id={ad.id} isSaved={isSaved} />
            <Image src={ad.imageUrls.at(1) || "/images/unknown-avatar.png"} alt='' width={234} height={124} className='object-cover w-full h-64 rounded-t-lg' />
            <div className='px-2.5 py-2 flex flex-col gap-2.5'>
                <div className='flex justify-between'>
                    <span className={`${ad.type === 'Apartment' && "bg-emerald-700"}
                                 ${ad.type === 'Villa' && "bg-indigo-600"} text-white px-3 py-0.5 rounded-xl `}>
                        {ad.type === "Apartment" ? "آپارتمان" : (ad.type === 'Villa' ? "ویلا" : "آپارتمان ویلایی")} </span>
                    <span className='text-gray-600'> {formatTime(new Date(ad.cretedAt).getTime())}  پیش</span>
                </div>
                <p className='font-semibold'>{ad.area} متری {ad.number_of_bedrooms} خوابه - {ad.city === "Tehran" ? "تهران" : "کرج"} {ad.district} </p>
                <p> رهن : <span className='font-semibold'>{ad.mortgage_value.toLocaleString("fa-IR")} </span><span className='text-gray-700'> تومان</span> </p>
                <p>
                    اجاره :  <span className='font-semibold'>{ad.rent_value.toLocaleString("fa-IR")} </span> <span className='text-gray-700'> تومان</span>
                </p>
            </div>
        </article>
    )
}

export default PropertyCard