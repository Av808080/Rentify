import Rent from "@/components/rent"
import { SearchParams } from "@/types/filterOption.type"

const RentPage = async ({ searchParams }: { searchParams: Promise<SearchParams> }) => {
    const _searchParams = await searchParams
    return <Rent searchParams={_searchParams} />
}

export default RentPage