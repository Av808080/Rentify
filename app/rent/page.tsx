import Rent from "@/components/rent"
import { SortBy } from "@/types/sortBy.type"

const RentPage = async ({ searchParams }: { searchParams: Promise<{ sort_by: SortBy }> }) => {
    const sortBy = (await searchParams).sort_by || "newest"
    return <Rent sortBy={sortBy} />
}

export default RentPage