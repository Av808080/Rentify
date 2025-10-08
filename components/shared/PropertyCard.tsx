import Image from 'next/image'
import LikeButton from './like-button'
import { Property } from '@prisma/client'
import { formatTime } from '@/helper/formatTime'
import DeleteButton from './delete-button'

const PropertyCard = ({ advertisement: ad, isSaved, isDeletable = false }: { advertisement: Property, isSaved: boolean, isDeletable?: boolean }) => {
    return (
        <article key={ad.id} className='relative ring ring-gray-300 rounded-lg shadow-md shadow-gray-500 w-72 h-[360px]'>
            <div className='absolute top-3 right-3'>
                <LikeButton id={ad.id} isSaved={isSaved} />
            </div>
            {isDeletable && <DeleteButton id={ad.id} className='absolute -top-2 -left-2 bg-red-500 text-white h-8 w-8 rounded-full px-3 py-3 flex justify-center items-center text-3xl font-bold cursor-pointer' >&times;</DeleteButton>}
            <Image src={ad.imageUrls.at(0) || "/svgs/no-camera.svg"} alt='' width={234} height={124} className={`${ad.imageUrls.at(0) && "object-cover"} w-full h-[216px] rounded-t-lg bg-gray-400/60`} />
            <div className='px-2.5 py-2 flex flex-col gap-2.5 justify-between'>
                <div className='flex flex-col gap-4'>
                    <div className='flex justify-between'>
                        <span className={`${ad.type === 'Apartment' && "bg-emerald-700"}
                                 ${ad.type === 'Villa' && "bg-indigo-600"}  ${ad.type === 'Villa_Apartment' && "bg-amber-600"} text-white px-3 py-0.5 rounded-xl `}>
                            {ad.type === "Apartment" ? "آپارتمان" : (ad.type === 'Villa' ? "ویلا" : "آپارتمان ویلایی")} </span>
                        <span className='text-gray-600 flex items-center gap-1.5'>
                            <Image src='/svgs/clock.svg' alt='زمان' width={22} height={22} className='w-5 h-5' />
                            {formatTime(new Date(ad.createdAt).getTime())}  پیش</span>
                    </div>
                    <p className='font-semibold line-clamp-1' title={ad.city === "Tehran" ? `تهران ${ad.district}` : `کرج ${ad.district} `}  >{ad.area} متری {ad.number_of_bedrooms} خوابه - {ad.city === "Tehran" ? "تهران" : "کرج"} {ad.district} </p>
                </div>
                <div>
                    <p> رهن : <span className='font-semibold'>{ad.mortgage_value.toLocaleString("fa-IR")} </span><span className='text-gray-700'> تومان</span> </p>
                    <p>
                        اجاره :  <span className='font-semibold'>{ad.rent_value.toLocaleString("fa-IR")} </span> <span className='text-gray-700'> تومان</span>
                    </p>
                </div>
            </div>
        </article>
    )
}

export default PropertyCard