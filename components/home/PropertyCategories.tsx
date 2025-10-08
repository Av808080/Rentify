import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import MiniSpinner from "@/components/ui/MiniSpinner";
import NumberOfProperties from "./NumberOfProperties";
import { PropertyType } from "@/types/filterOption.type";

const PropertyCategories = () => {
    return (
        <section className="grid xl:grid-cols-3 gap-8 grid-cols-2 max-[800px]:grid-cols-1 place-items-center gap-y-12 my-4">
            {["Villa", "Apartment", "Villa_Apartment"].map((type) =>
                <Link href={`/rent?type=${type}`} key={type} className="w-[370px] h-[360px] relative rounded-lg max-[400px]:w-[300px] max-[400px]:h-[280px]">
                    <Image src={`/images/${type}.jpg`} alt="" width={260} height={260} className="w-full h-full object-center rounded-lg" />
                    <div className="absolute bottom-2 w-[350px] max-[400px]:w-[280px] mx-3  bg-slate-200/90  py-4 px-4 rounded-xl flex justify-between items-center">
                        <div className="flex flex-col gap-0.5">
                            <h3 className="font-bold text-xl">
                                {type === "Villa" ? "ویلا" : type === "Apartment" ? "آپارتمان" : " آپارتمان ویلایی"}
                            </h3>
                            <div className="text-gray-700"><Suspense fallback={<MiniSpinner isDark />}>  <NumberOfProperties type={type as PropertyType} /> ملک </Suspense>
                            </div>
                        </div>
                        <button className="w-12 h-12 flex justify-center items-center text-white rounded-full bg-primary font-black text-2xl cursor-pointer" >&larr;</button>
                    </div>
                </Link>
            )}


        </section>
    )
}

export default PropertyCategories