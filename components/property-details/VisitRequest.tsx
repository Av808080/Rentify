"use client"
import { useState } from "react"
import Modal from "../ui/Modal"
import { Calendar } from "react-multi-date-picker"
import persian from "react-date-object/calendars/persian"
import persian_fa from "react-date-object/locales/persian_fa"
import toast from "react-hot-toast"
import { setVisitRequest } from "@/lib/actions/visitRequest"

const VisitRequest = ({ id }: { id: string }) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    const [date, setdate] = useState<string | undefined>(undefined)
    const sendVisitRequest = async () => {
        if (!date)
            return null
        const res = await setVisitRequest(id, date);
        if (res.ack)
            toast.success(`تاریخ ${date} برای مالک ارسال شد. \n از طریق پنل میتوانید وضعیت درخواست خود را مشاهده نمایید.`, { duration: 4000 });
        else
            toast.error(res?.message || 'خطایی در پشت صحنه رخ داد.');
        setIsModalOpen(false)
    }
    return (
        <>
            <button type="button" className='bg-primary text-white rounded-md py-2 w-full cursor-pointer hover:bg-primary/90 duration-200' onClick={() => setIsModalOpen(true)} > درخواست بازدید</button>
            {isModalOpen && <Modal closeModal={() => setIsModalOpen(false)}>
                <div className="flex flex-col gap-4 pt-1">
                    <h2 className="text-lg font-bold">تاریخ بازدید خود را انتخاب کنید.</h2>
                    <Calendar calendar={persian} locale={persian_fa}
                        value={date} onChange={(d) => setdate(d?.format())}
                        maxDate={new Date().setMonth(new Date().getMonth() + 1)}
                        minDate={new Date()}
                        disableYearPicker
                        disableMonthPicker
                    />
                    <button className="w-full bg-primary text-white font-semibold py-2 rounded-lg cursor-pointer disabled:opacity-75"
                        disabled={!date} type="button" onClick={sendVisitRequest}>ارسال درخواست</button>
                </div>
            </Modal>}
        </>
    )
}

export default VisitRequest