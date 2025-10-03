import Link from 'next/link'
import ProperiesList from './ProperiesList'
import { SortBy } from '@/types/sortBy.type'
import SpinnerContainer from '../shared/SpinnerContainer'

const Rent = ({ sortBy }: { sortBy: SortBy }) => {
    return (
        <main>
            <h1 className="font-bold text-3xl my-8">رهن و اجاره آپارتمان</h1>
            <div className={`flex gap-6 text-lg font-semibold  `}>
                <Link className={`py-2 ${sortBy === 'newest' ? "text-primary border-b-2 border-primary" : "text-gray-600"}`} href='/rent?sort_by=newest'>جدیدترین</Link>
                <Link className={`py-2 ${sortBy === 'high-price' ? "text-primary border-b-2 border-primary" : "text-gray-600"}`} href='/rent?sort_by=high-price'>گران ترین</Link>
                <Link className={`py-2 ${sortBy === 'low-price' ? "text-primary border-b-2 border-primary" : "text-gray-600"}`} href='/rent?sort_by=low-price'>ارزان ترین</Link>
            </div>
            <SpinnerContainer>
                <ProperiesList sortBy={sortBy} />
            </SpinnerContainer>
        </main>
    )
}

export default Rent