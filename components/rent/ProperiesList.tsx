import Link from 'next/link'
import { getAllProperties } from '@/lib/getAllProperties'
import { getSavedAdvertisementIds } from '@/lib/getSavedAdvertisement'
import PropertyCard from '../shared/PropertyCard'
import Image from 'next/image'
import { filterProperties } from '@/helper/filterProperties'
import { SearchParams } from '@/types/filterOption.type'

const ProperiesList = async ({ searchParams }: { searchParams: SearchParams }) => {
  const savedProperties = await getSavedAdvertisementIds() || []
  let properties = await getAllProperties() || []  
  properties = filterProperties(properties, searchParams )

  if (!properties.length)
    return <section className='flex flex-col items-center gap-6 my-8'>
      <Image src='/svgs/no-ads.svg' alt='هنوز آگهی ای را ثبت نشده است.' width={244} height={183} />
      <h2 className='text-2xl font-extrabold'> هیچ آگهی ای پیدا نشد.</h2>
    </section>
  return (
    <section className="grid xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 place-items-center gap-x-12 gap-y-16 my-8 px-4">
      {properties.map(ad => <Link key={ad.id} href={`/rent/${ad.id}`}> <PropertyCard key={ad.id} advertisement={ad}
        isSaved={!!(savedProperties.find(s => s.propertyId === ad.id))} /> </Link>)}
    </section>
  )
}

export default ProperiesList