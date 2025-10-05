import { convertToPersianNumber } from '@/helper/convertNumberToPersian'
import { acceptVisitRequest, rejectVisitRequest } from '@/lib/actions/visitRequest'
import { getAllVisitRequests } from '@/lib/getVisitRequests'
import React from 'react'

const VisitRequestPage = async () => {
    const requests = await getAllVisitRequests() || []
    if(!requests.length)
         return <h1 className='text-xl font-bold text-gray-700 text-center my-4'>هیچ درخواستی برای بازدید از املاک شما وجود ندارد.</h1>
    return (
        <table className='w-full border-collapse overflow-scroll'>
            <thead className='bg-slate-300/70'>
                <tr>
                    <th className='border border-indigo-500 px-2 py-4'>شماره</th>
                    <th className='border border-indigo-500 px-2 py-4'>ملک</th>
                    <th className='border border-indigo-500 px-2 py-4'>نام و نام خانوادگی درخواست کننده</th>
                    <th className='border border-indigo-500 px-2 py-4'>شماره تلفن</th>
                    <th className='border border-indigo-500 px-2 py-4'>تاریخ درخواستی</th>
                    <th className='border border-indigo-500 px-2 py-4'>وضعیت</th>
                    <th className='border border-indigo-500 px-2 py-4'>تغییر وضعیت</th>
                </tr>
            </thead>
            <tbody >
                {requests.map((req, i) => <tr className='odd:bg-indigo-200 even:bg-indigo-100' key={i}>
                    <td className='text-center border border-indigo-600 py-2 px-2'>#{i + 1}</td>
                    <td className='text-center border border-indigo-600 py-2 px-2'>{req.Property.district} {convertToPersianNumber(req.Property.area)} متری</td>
                    <td className='text-center border border-indigo-600 py-2 px-2'>{req.user.firstName} {req.user.lastName}</td>
                    <td className='text-center border border-indigo-600 py-2 px-2'>{convertToPersianNumber(req.user.phone)}</td>
                    <td className='text-center border border-indigo-600 py-2 px-2'>{req.visitedDate}</td>
                    <td className='text-center border border-indigo-600 py-2 px-2'>
                        <span className={`text-white px-4 py-0.5 rounded-lg ${req.status === 'pending' ? "bg-orange-400" : req.status === 'accepted' ? "bg-emerald-600" : "bg-red-600"}`}>  {req.status === 'accepted' ? "تایید شده" : req.status === 'pending' ? "نامشخص" : "رد شده"} </span>
                    </td>
                    <td className='text-center border border-indigo-600 py-2 px-2'>
                        {req.status !== "pending" ? "---" : <form className='flex items-center justify-center gap-2'>
                            <button type='submit' formAction={rejectVisitRequest.bind(null, req.propertyId, req.userId,req.visitedDate)} className='bg-red-600 hover:bg-red-600/80 duration-200 text-white px-2 py-1 rounded-lg cursor-pointer'>رد درخواست</button>
                            <button type='submit' formAction={acceptVisitRequest.bind(null, req.propertyId, req.userId , req.visitedDate)} className='bg-green-600 hover:bg-green-600/80 duration-200 text-white px-2 py-1 rounded-lg cursor-pointer'> تایید درخواست</button>
                        </form>}
                    </td>
                </tr>)}
            </tbody>
        </table>
    )
}

export default VisitRequestPage