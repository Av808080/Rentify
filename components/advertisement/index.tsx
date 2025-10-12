"use client"
import { ChangeEvent, useActionState, useEffect, useState } from "react"
import { Step1, Step2, Step3, Step4, Step5, Step6 } from './steps'
import Image from "next/image"
import Sidebar from "./sidebar"
import MiniSpinner from "../ui/MiniSpinner"
import { registerProperty } from "@/lib/actions/registerProperty"
import { type Property } from "@/types/Property.type"
import toast from "react-hot-toast"
import { redirect } from "next/navigation"

const Advertisement = () => {
    const [step, setStep] = useState(1)
    const [data, setData] = useState<Property>({ facilities: [] as string[], is_empty: false } as Property)
    const [state, formAction, isPending] = useActionState(registerProperty.bind(null, data), undefined)
    const onChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target
        if (name === 'facilities') {
            if (data.facilities.includes(value))
                setData(d => ({ ...d, [name]: d.facilities.filter(f => f !== value) }))
            else
                setData(d => ({ ...d, [name]: [...d.facilities, value] }))
        }
        else if (name === 'is_empty')
            setData(d => ({ ...d, is_empty: value === "true" }))
        else
            setData(d => ({ ...d, [name]: type === "number" ? +value : value }))
    }

    const onSetLocation = (lat: number, lng: number) => setData(d => ({ ...d, lat, lng }))
    const onSetImageUrls = (imageUrls: string[]) => setData(d => ({ ...d, imageUrls }))
    console.log({ state });

    useEffect(() => {        
        if (typeof state?.ack === 'number') {
            if (state.ack === 0)
                toast.error("خطایی در اطلاعات واردشده صفحات قبل وجود دارد.\n خطاها را تصحیح و دوباره آگهی را ثبت کنید.")
            else if (state.ack === 1) {
                toast.success("آگهی شما با موفقیت ثبت شد.")
                redirect("/rent")
            } else if (state.ack === -1)
                toast.error("افزودن آگهی با خطا مواجه شد\nدقایقی دیگر امتحان کنید.")
        }
    }, [state])
    return (
        <main className="flex gap-2 my-6 md:h-[524px]">
            <Sidebar />
            <Image src={`/svgs/advertisement/step-${step}.svg`} className="flex-1/4 md:block hidden" alt={step + "مرحله"} width={287} height={608} />
            <section className="flex-2/4 py-4 flex flex-col gap-4">
                {step === 1 && <Step1 data={data} onChange={onChange} errors={state?.errors} />}
                {step === 2 && <Step2 data={data} onChange={onChange} errors={state?.errors} onSetLocation={onSetLocation} />}
                {step === 3 && <Step3 data={data} onChange={onChange} errors={state?.errors} />}
                {step === 4 && <Step4 data={data} onChange={onChange} />}
                {step === 5 && <Step5 data={data} onChange={onChange} errors={state?.errors} />}
                {step === 6 && <Step6 imageUrls={data.imageUrls || [] as string[]} onSetImageUrls={onSetImageUrls} />}
                <form action={formAction} className="flex gap-4 self-end mt-auto mb-4">
                    {step !== 1 && <button type="button" onClick={() => setStep(s => s - 1)} className='px-8 py-2 rounded-md bg-white text-primary ring-2 ring-primary cursor-pointer hover:bg-slate-200 duration-200' >مرحله قبل </button>}
                    {step < 6 && <button type="button" onClick={() => setStep(s => s + 1)} className='px-8 py-2 rounded-md bg-primary text-white ring-2 ring-primary cursor-pointer hover:bg-primary/90 duration-200'>
                        مرحله بعد
                    </button>}
                    {step === 6 && <button type="submit" className='px-8 py-2 rounded-md bg-primary text-white ring-2 ring-primary cursor-pointer hover:bg-primary/90 duration-200 flex gap-2 disabled:opacity-70' disabled={isPending}>
                        ثبت نهایی
                        {isPending && <MiniSpinner />}
                    </button>}
                </form>
            </section>
        </main>
    )
}

export default Advertisement