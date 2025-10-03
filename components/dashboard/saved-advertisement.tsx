import { getSavedAdvertisement } from '@/lib/getSavedAdvertisement'
import React from 'react'
import PropertyCard from '../shared/PropertyCard'
import Image from 'next/image'

const SavedAdvertisement = async () => {
  const savedAds = await getSavedAdvertisement() || []
  if (!savedAds.length)
    return <div className='flex justify-center items-center flex-col gap-4'>
      <Image src='/svgs/search-ads.svg' alt='آگهی ای را ذخیره نکرده اید.' width={200} height={200} />
      <h2 className='text-2xl font-extrabold'>شما هنوز آگهی ای را ذخیره نکرده اید.</h2>
      <p className='text-gray-600'>از طریق آیکون «نشان‌کردن» می‌تونید آگهی‌های مورد نظرتون رو در این لیست ذخیره کنید.</p>
    </div>

  return (
    <div className='grid grid-cols-3 gap-x-6 gap-y-10'>
      {savedAds.reverse().map(ad => <PropertyCard key={ad.propertyId} advertisement={ad.property} isSaved />)}
    </div>
  )
}

export default SavedAdvertisement