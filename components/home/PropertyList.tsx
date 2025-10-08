import { getNewProperties } from "@/lib/getProperties"
import PropertiesGrid from "../shared/PropertiesGrid"
import { getSavedAdvertisement } from "@/lib/getSavedAdvertisement"

const PropertyList = async () => {
    const properties = await getNewProperties() || []
    const savedProperties = await getSavedAdvertisement() || []

    return <PropertiesGrid properties={properties} savedProperties={savedProperties} />

}

export default PropertyList