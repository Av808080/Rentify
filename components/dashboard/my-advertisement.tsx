import Link from 'next/link'
import Image from 'next/image'
import { getMyAdvertisement } from '@/lib/getMyAdvertisement'
import { getSavedAdvertisementIds } from '@/lib/getSavedAdvertisement'
import PropertyCard from '../shared/PropertyCard'

const MyAdvertisement = async () => {
    const advertisements = await getMyAdvertisement() || []
    const savedAds = await getSavedAdvertisementIds() || []

    if (!advertisements.length)
        return <div className='flex flex-col items-center gap-4'>
            <Image src='/svgs/no-ads.svg' alt='هنوز آگهی ای را ثبت نکرده اید.' width={244} height={183} />
            <h2 className='text-2xl font-extrabold'>شما هنوز آگهی ای را ثبت نکرده اید.</h2>
            <p className='text-gray-600'>روزانه هزاران مشتری در رنتی‌فای در جستجوی ملک مورد نظرشان هستند.</p>
            <Link href='/advertisement' className='bg-primary px-4 py-2 rounded-md text-white hover:bg-primary/90 duration-200'>ثبت آگهی رایگان </Link>
        </div>

    return (
        <div className='grid md:grid-cols-3 grid-cols-1 place-items-center gap-x-6 gap-y-10'>
            {advertisements.reverse().map(ad => <PropertyCard key={ad.id} advertisement={ad}
                isSaved={!!(savedAds.find(s => s.propertyId === ad.id))} isDeletable />
            )}
        </div>
    )
}

export default MyAdvertisement