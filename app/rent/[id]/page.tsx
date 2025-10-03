import { getPropertyById } from '@/lib/getPropertyById'
import { notFound } from 'next/navigation'
import { getSavedAdvertisementIds } from '@/lib/getSavedAdvertisement'
import PropertyDetails from '@/components/property-details'

const PropertyDetailsPage = async ({ params }: { params: Promise<{ id: string }> }) => {
    const id = (await params).id
    const property = await getPropertyById(id)
    const savedProperties = await getSavedAdvertisementIds()
    if (!property)
        return notFound()
    return (
        <PropertyDetails property={property} id={id} isPropertySaved={!!(savedProperties?.find(s => s.propertyId === id))} />
    )
}

export default PropertyDetailsPage