import Link from 'next/link'
import { sortProperties } from '@/helper/sortProperties'
import { getAllProperties } from '@/lib/getAllProperties'
import { getSavedAdvertisementIds } from '@/lib/getSavedAdvertisement'
import PropertyCard from '../shared/PropertyCard'
import { SortBy } from '@/types/sortBy.type'

const ProperiesList = async ({ sortBy }: { sortBy: SortBy }) => {
  const savedProperties = await getSavedAdvertisementIds() || []
  let properties = await getAllProperties() || []
  properties = sortProperties(properties, sortBy)
  
  return (
    <section className="grid grid-cols-4 gap-x-8 gap-y-16 my-8">
      {properties.map(ad => <Link key={ad.id} href={`/rent/${ad.id}`}> <PropertyCard key={ad.id} advertisement={ad}
        isSaved={!!(savedProperties.find(s => s.propertyId === ad.id))} /> </Link>)}
    </section>
  )
}

export default ProperiesList