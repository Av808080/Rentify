import Link from "next/link"
import Loan from "./Loan"
import PropertyCategories from "./PropertyCategories"
import PropertyList from "./PropertyList"
import SpinnerContainer from "../shared/SpinnerContainer"
import HowItWorks from "./HowWorks"

const Home = () => {
    return (
        <main>
            <PropertyCategories />
            <section className="my-12">
                <div className="flex justify-center sm:justify-between my-4 px-4">
                    <h2 className="font-bold text-2xl">پربازدیدهای هفته ی گذشته</h2>
                    <Link href='/rent' className="text-primary hidden font-bold sm:flex items-center gap-1">مشاهده همه 
                    <span className="text-3xl font-black">&larr;</span> </Link>
                </div>
                <SpinnerContainer> <PropertyList /></SpinnerContainer>
                 <Link href='/rent' className="text-primary w-full justify-center font-bold flex items-center gap-1 sm:hidden">مشاهده همه 
                    <span className="text-3xl font-black">&larr;</span> </Link>
            </section>
            <HowItWorks />
            <Loan />
        </main>
    )
}

export default Home