import { getAllProperties } from '@/lib/getProperties'
import { getSavedAdvertisementIds } from '@/lib/getSavedAdvertisement'
import Image from 'next/image'
import { filterProperties } from '@/helper/filterProperties'
import { SearchParams } from '@/types/filterOption.type'
import PropertiesGrid from '../shared/PropertiesGrid'

const ProperiesList = async ({ searchParams }: { searchParams: SearchParams }) => {
  const savedProperties = await getSavedAdvertisementIds() || []
  let properties = await getAllProperties() || []
  properties = filterProperties(properties, searchParams)

  if (!properties.length)
    return <section className='flex flex-col items-center gap-6 my-8'>
      <Image src='/svgs/no-ads.svg' alt='هنوز آگهی ای را ثبت نشده است.' width={244} height={183} />
      <h2 className='text-2xl font-extrabold'> هیچ آگهی ای پیدا نشد.</h2>
    </section>
  return (
    <PropertiesGrid properties={properties} savedProperties={savedProperties} />
  )
}

export default ProperiesList