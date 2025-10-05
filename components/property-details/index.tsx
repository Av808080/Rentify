import Image from 'next/image'
import { Fragment } from 'react'
import Map from '../map'
import LikeButton from '../shared/like-button'
import Slider from '../ui/Slider'
import { formatTime } from '@/helper/formatTime'
import { Property, User } from '@prisma/client'
import { getAuth } from '@/lib/getAuth'
import { convertToPersianNumber } from '@/helper/convertNumberToPersian'
import ContactOwner from './ContactOwner'

const PropertyDetails = async ({ property, id, isPropertySaved }: { isPropertySaved: boolean, id: string, property: Property & { owner: User } }) => {
    const user = await getAuth()
    return (
        <main className='px-1'>
            {property.imageUrls.length > 0 && <Slider imageUrls={property.imageUrls} />}
            <div className='flex gap-8 my-6'>
                <section className='flex-3/4 flex flex-col gap-4'>
                    <div className='flex flex-col gap-4 border-b-2 border-gray-300 pb-8 '>
                        <div className='flex justify-between '>
                            <h1 className='text-lg font-semibold items-center'>آپارتمان {property.area} متری {property.number_of_bedrooms} خوابه -
                                {property.city === "Tehran" ? "تهران" : "کرج"} {property.district}
                            </h1>
                            <div className='flex items-center gap-2'>
                                <LikeButton isSaved={isPropertySaved} id={id} />
                                <button className='cursor-pointer'><Image src='/svgs/share.svg' alt='' width={24} height={24} />
                                </button>
                            </div>
                        </div>
                        <p className='flex items-center gap-1 text-gray-600'>
                            <Image src='/svgs/clock.svg' alt='' width={24} height={24} />
                            {formatTime(new Date(property.createdAt).getTime())} پیش</p>
                        <p className='font-semibold text-xl'>رهن : {convertToPersianNumber(Number(property.mortgage_value))} تومان </p>
                        <p className='font-semibold text-xl'>اجاره : {convertToPersianNumber(Number(property.rent_value))} تومان </p>
                    </div>
                    <div className='border-b-2 border-gray-300 pb-8 '>
                        <h2 className='font-bold text-xl py-2 border-b-2 border-primary w-fit mb-8'>اطلاعات اصلی </h2>
                        <div className='grid grid-cols-2 max-[400px]:grid-cols-1 md:grid-cols-3 gap-y-4'>
                            <p className='text-gray-600'> مساحت بنا : <span className='font-semibold text-gray-700'> {convertToPersianNumber(property.area)} متر </span> </p>
                            <p className='text-gray-600'> مساحت زیر بنا : <span className='font-semibold to-gray-900'> {convertToPersianNumber(property.infrastructure_area)} متر </span> </p>
                            <p className='text-gray-600'> سال ساخت : <span className='font-semibold to-gray-900'> {convertToPersianNumber(property.construction_year)}  </span> </p>
                            <p className='text-gray-700'> تعداد خواب : <span className='font-semibold text-gray-600'> {property.number_of_bedrooms.toLocaleString("fa-IR")} خوابه  </span> </p>
                            {property.type !== "Villa" && <p className='text-gray-600'> نوع واحد : <span className='font-semibold to-gray-900'> {property.geoLocation === 'North' ? "شمالی" : "جنوبی"} </span> </p>}
                            {property.type === "Apartment" && <>
                                <p className='text-gray-700'> طبقه : <span className='font-semibold text-gray-600'> {property.floor && convertToPersianNumber(property.floor)} </span> </p>
                                <p className='text-gray-700'> تعداد کل طبقات : <span className='font-semibold text-gray-600'> {property.all_floors && convertToPersianNumber(property.all_floors)}   </span> </p>
                                <p className='text-gray-700'> تعداد واحد در هر طبقه : <span className='font-semibold text-gray-600'> {property.apartment_per_floor && convertToPersianNumber(property.apartment_per_floor)} </span> </p> </>}
                        </div>
                    </div>
                    {!!property.facilities.length && <div className='pb-8 border-b-2 border-gray-300'>
                        <h2 className='font-bold text-xl py-2 border-b-2 border-primary w-fit mb-8'>تجهیزات و امکانات</h2>
                        <ul className='grid grid-cols-2 md:grid-cols-3 text-gray-700 gap-4 place-content-center'>
                            {property.facilities.map(facility => <li key={facility}> {facility} </li>)}
                        </ul>
                    </div>}
                    <div className='pb-8 border-b-2 border-gray-300'>
                        <h2 className='font-bold text-xl py-2 border-b-2 border-primary w-fit mb-8'>توضیحات</h2>
                        <p>{property.descriptions.split("\n").map((txt, i) => <Fragment key={i}> {txt} <br /> </Fragment>)}  </p>
                    </div>
                    <div className='pb-8 border-b-2 border-gray-300'>
                        <h2 className='font-bold text-xl py-2 border-b-2 border-primary w-fit mb-8'>موقعیت مکانی</h2>
                        <p className='mb-4' >آدرس :  {property.address}</p>
                        <div className='w-full h-64 shadow-md shadow-gray-600 rounded-lg -z-10'>
                            <Map lat={property.lat} lng={property.lng} />
                        </div>
                    </div>
                </section>
                <section className='lg:flex-1/4'>
                    <ContactOwner isMyProperty={user?.id === property.owner.id} id={property.id} owner={property.owner} phone={user?.phone} />
                </section>
            </div>
        </main>
    )
}

export default PropertyDetails