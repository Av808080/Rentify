import Link from 'next/link'
import ProperiesList from './ProperiesList'
import SpinnerContainer from '../shared/SpinnerContainer'
import FilterProperties from './FilterProperties'
import { SearchParams, SortBy } from '@/types/filterOption.type'

const Rent = ({ searchParams }: { searchParams: SearchParams }) => {
    const sortBy = searchParams.sort_by || "newest"

    const createUrlSearchParams = (sort_by: SortBy) => {
        const s = new URLSearchParams()
        Object.entries(searchParams).forEach(([key, value]) => {
            if (key === "sort_by")
                s.delete("sort_by")
            else
                s.set(key, value as string)
        })
        s.set("sort_by", sort_by)
        return `/rent?${s}`
    }

    return (
        <main>
            <div className='flex gap-6 items-center'>
                <h1 className="font-bold text-2xl sm:text-3xl my-8">رهن و اجاره آپارتمان</h1>
                <FilterProperties />
            </div>
            <div className={`flex gap-6 text-lg font-semibold max-[480px]:justify-center `}>
                <Link className={`py-2 ${sortBy === 'newest' ? "text-primary border-b-2 border-primary" : "text-gray-600"}`} href={createUrlSearchParams("newest")}>جدیدترین</Link>
                <Link className={`py-2 ${sortBy === 'high-price' ? "text-primary border-b-2 border-primary" : "text-gray-600"}`} href={createUrlSearchParams("high-price")}>گران ترین</Link>
                <Link className={`py-2 ${sortBy === 'low-price' ? "text-primary border-b-2 border-primary" : "text-gray-600"}`} href={createUrlSearchParams("low-price")}>ارزان ترین</Link>
            </div>
            <SpinnerContainer>
                <ProperiesList searchParams={searchParams} />
            </SpinnerContainer>
        </main>
    )
}

export default Rent