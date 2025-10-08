import Link from 'next/link'
import { Property } from '@prisma/client'
import PropertyCard from './PropertyCard'

const PropertiesGrid = ({properties ,savedProperties} :{properties:Property[] ,savedProperties:{propertyId:string}[] }) => {
  return (
    <div className="grid xl:grid-cols-4 lg:grid-cols-3 sm:grid-cols-2 grid-cols-1 place-items-center gap-x-12 gap-y-16 my-6 px-4">
      {properties.map(ad => <Link key={ad.id} href={`/rent/${ad.id}`}> <PropertyCard key={ad.id} advertisement={ad}
        isSaved={!!(savedProperties.find(s => s.propertyId === ad.id))} /> </Link>)}
    </div>
  )
}

export default PropertiesGrid