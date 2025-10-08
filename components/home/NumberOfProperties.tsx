import { PropertyType } from '@/types/filterOption.type'
import { getNumberOfProperties } from '@/lib/getPropertyNumbers'

const NumberOfProperties = async ({ type }: { type: PropertyType }) => {
    const numbers = await getNumberOfProperties(type)
    return (
        <span>
            {numbers?._count || 0}
        </span>
    )
}

export default NumberOfProperties