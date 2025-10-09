"use client"
import { useState, ChangeEvent } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Link from "next/link"
import Image from "next/image"
import Modal from "../ui/Modal"
import { convertToPersianNumber } from "@/helper/convertNumberToPersian"
import Input from "../ui/Input"
import { PropertyType } from "@/types/filterOption.type"

const FilterProperties = () => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [isOpenMenu, setIsOpenMenu] = useState("")
    const router = useRouter()
    const _searchParams = useSearchParams()
    const defaultValue = {
        max_rent_value: _searchParams.get("max_rent_value") || "",
        min_rent_value: _searchParams.get("min_rent_value") || "",
        max_mortgage_value: _searchParams.get("max_mortgage_value") || "",
        min_mortgage_value: _searchParams.get("min_mortgage_value") || "",
        city: _searchParams.get("city") as "Tehran" | "Karaj" || "",
        just_image_ads: !!_searchParams.get("just_image_ads") || false,
        max_area: _searchParams.get("max_area") || "",
        min_area: _searchParams.get("min_area") || "",
        number_of_bedrooms: Number(_searchParams.get("number_of_bedrooms")) || 0,
        type: _searchParams.getAll("type") as PropertyType[] || []
    }
    const [filters, setFilters] = useState(defaultValue)

    const seeResults = () => {
        const searchParams = new URLSearchParams()
        const sort_by = _searchParams.get("sort_by")
        if (sort_by) searchParams.set("sort_by", sort_by)
        Object.entries(filters).forEach(([key, value]) => {
            if (typeof value === 'object') {
                if (searchParams.has(key))
                    searchParams.delete(key)
                value.map(v => searchParams.append(key, v))
            }
            else if (key === 'just_image_ads' && !value)
                searchParams.delete(key)
            else if (value && value !== "0")
                searchParams.set(key, value as string)
        })
        router.push(`/rent?${searchParams}`)
        setIsModalOpen(false)
    }
    const changeHandler = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        const { name, value } = e.target
        if (name === "type")
            setFilters(f => ({
                ...f, type: filters.type.includes(value as PropertyType)
                    ? f.type.filter(t => t !== value) : [...f.type, value as PropertyType]
            }))
        else setFilters(f => ({ ...f, [name]: value }))
    }

    const clearInput = (name: string) => {
        setFilters(f => ({ ...f, [name]: "" }))
    }

    return (
        <section>
            <h3 onClick={() => setIsModalOpen(true)} className="relative bg-primary py-1.5 px-4 rounded-2xl text-white cursor-pointer hover:bg-primary/90 duration-200">
                <span className="absolute top-0 -left-1 block bg-red-600 w-3 h-3 rounded-full border border-white"></span>
                فیلترها</h3>
            {isModalOpen && <Modal closeModal={() => setIsModalOpen(false)}>
                <div className="flex flex-col gap-4 max-[500px]:min-w-[260px] min-w-sm lg:min-w-lg">
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setIsOpenMenu(s => s === "type" ? "" : "type")} >
                        <span>نوع ملک</span> <DownArrow isOpen={isOpenMenu === 'type'} /> </div>
                    {
                        isOpenMenu === 'type' && <div className="flex flex-col py-2">
                            <div className="flex gap-2 items-center">
                                <input type="checkbox" name="type" onChange={changeHandler} value="Apartment" className="accent-primary cursor-pointer" checked={filters.type.includes("Apartment")} />
                                <label htmlFor="">آپارتمان</label>
                            </div>
                            <div className="flex gap-2 items-center">
                                <input type="checkbox" name="type" onChange={changeHandler} value="Villa_Apartment" className="accent-primary cursor-pointer" checked={filters.type.includes("Villa_Apartment")} />
                                <label htmlFor="">آپارتمان ویلایی</label>
                            </div>
                            <div className="flex gap-2 items-center">
                                <input type="checkbox" name="type" onChange={changeHandler} value="Villa" className="accent-primary cursor-pointer" checked={filters.type.includes("Villa")} />
                                <label htmlFor="">ویلا</label>
                            </div>
                        </div>
                    }
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setIsOpenMenu(s => s === "city" ? "" : "city")} ><span>شهر</span> <DownArrow isOpen={isOpenMenu === 'city'} /></div>
                    {
                        isOpenMenu === 'city' && <div className={`flex flex-col py-2`} >
                            <div className="flex gap-2 items-center">
                                <input type="radio" name="city" id="Tehran" className="accent-primary cursor-pointer" onChange={changeHandler} value="Tehran" checked={filters.city === 'Tehran'} />
                                <label htmlFor="Tehran">تهران</label>
                            </div>
                            <div className="flex gap-2 items-center">
                                <input type="radio" name="city" id="Karaj" className="accent-primary cursor-pointer"
                                    onChange={changeHandler} value="Karaj" checked={filters.city === 'Karaj'} />
                                <label htmlFor="Karaj">کرج</label>
                            </div>
                        </div>
                    }
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setIsOpenMenu(s => s === "mortgage" ? "" : "mortgage")} >
                        <span>رهن</span> <DownArrow isOpen={isOpenMenu === 'mortgage'} /> </div>
                    {
                        isOpenMenu === 'mortgage' && <div className="w-2/3 flex gap-4 flex-col py-2">
                            <Input name="min_mortgage_value" label="حداقل قیمت" type="number" onChange={changeHandler} value={String(filters.min_mortgage_value)} isClearable clearInput={clearInput} />
                            <Input name="max_mortgage_value" label="حداکثر قیمت" type="number" onChange={changeHandler} value={String(filters.max_mortgage_value)} isClearable clearInput={clearInput} />
                        </div>
                    }
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setIsOpenMenu(s => s === "rent" ? "" : "rent")} ><span>اجاره</span> <DownArrow isOpen={isOpenMenu === 'rent'} /> </div>
                    {
                        isOpenMenu === 'rent' && <div className="w-2/3 flex gap-4 flex-col py-2">
                            <Input name="min_rent_value" label="حداقل قیمت" type="number" value={String(filters.min_rent_value)} onChange={changeHandler} isClearable clearInput={clearInput} />
                            <Input name="max_rent_value" label="حداکثر قیمت" type="number" value={String(filters.max_rent_value)} onChange={changeHandler} isClearable clearInput={clearInput} />
                        </div>
                    }
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setIsOpenMenu(s => s === "area" ? "" : "area")} ><span>متراژ</span> <DownArrow isOpen={isOpenMenu === 'area'} /> </div>
                    {
                        isOpenMenu === 'area' && <div className="w-1/2 flex gap-4 flex-col">
                            <Input name="min_area" label="حداقل متراژ" type="number" value={String(filters.min_area)} onChange={changeHandler} isClearable clearInput={clearInput} />
                            <Input name="max_area" label="حداکثر متراژ" type="number" value={String(filters.max_area)} onChange={changeHandler} isClearable clearInput={clearInput} />
                        </div>
                    }
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setIsOpenMenu(s => s === "number_of_bedrooms" ? "" : "number_of_bedrooms")} ><span>تعداد اتاق</span> <DownArrow isOpen={isOpenMenu === 'number_of_bedrooms'} /> </div>
                    {
                        isOpenMenu === 'number_of_bedrooms' && <div className="flex items-center justify-center py-2">
                            <button className="bg-slate-300 px-2 py-0 text-2xl rounded-lg cursor-pointer" onClick={() => setFilters(f => ({ ...f, number_of_bedrooms: f.number_of_bedrooms + 1 }))}> + </button>
                            <p className="w-20 text-center">{convertToPersianNumber(filters.number_of_bedrooms)} اتاق</p>
                            <button className="bg-slate-300 px-2 py-0 text-2xl rounded-lg cursor-pointer disabled:text-gray-400" onClick={() => setFilters(f => ({ ...f, number_of_bedrooms: f.number_of_bedrooms - 1 }))} disabled={filters.number_of_bedrooms === 0}> - </button>
                        </div>
                    }
                    <div className="flex justify-between items-center cursor-pointer" onClick={() => setIsOpenMenu(s => s === "hasimage" ? "" : "hasimage")} ><span>امکانات تصویری آگهی</span> <DownArrow isOpen={isOpenMenu === 'hasimage'} /> </div>
                    {
                        isOpenMenu === 'hasimage' && <div className="flex gap-6 justify-center">
                            <p>فقط آگهی های عکس دار</p>
                            <div onClick={() => setFilters(f => ({ ...f, just_image_ads: !(f.just_image_ads) }))} className={`bg-slate-400 w-16 h-6 rounded-full relative`}>
                                <span className={`w-7 h-7 block rounded-full absolute  cursor-pointer right-0 -top-[2px] ${filters.just_image_ads ? "-translate-x-9 bg-green-600" : "translate-x-0 bg-gray-700"} duration-300`}></span>
                            </div>
                        </div>
                    }
                    <div className="flex gap-2.5 sm:gap-4">
                        <Link href='/rent' className="text-primary bg-white py-2 flex-1 rounded-lg ring-1 ring-primary text-center" onClick={() => { setFilters(defaultValue); setIsModalOpen(false) }} > حذف همه فیلترها</Link>
                        <button className="bg-primary hover:bg-primary/90 duration-200 text-white py-2 flex-1 rounded-lg ring-1 ring-primary cursor-pointer" onClick={seeResults}>مشاهده نتایج</button>
                    </div>
                </div>
            </Modal>}
        </section>
    )
}

export default FilterProperties

export function DownArrow({ isOpen }: { isOpen: boolean }) {
    return <Image src='/svgs/downArrow.svg' className={`${isOpen ? "rotate-0" : "rotate-180"} duration-300`} alt="" width={24} height={24} />
}