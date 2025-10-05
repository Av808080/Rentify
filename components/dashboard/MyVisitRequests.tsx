import { cancelVisitRequest } from '@/lib/actions/visitRequest'
import { getMyVisitRequests } from '@/lib/getVisitRequests'
import React from 'react'

const MyVisitRequests = async  () => {
    const myVisitRequests = await getMyVisitRequests() ||[]
    if(!myVisitRequests.length)    
        return <h2 className='text-xl font-bold text-gray-700 text-center my-4'>هیچ درخواستی را ثبت نکرده اید.</h2>

  return (
    <table className='w-full border-collapse'>
        <thead className='bg-slate-300/50'>
            <tr>
                <th className='border border-indigo-500 px-2 py-4'>شماره</th>
                <th className='border border-indigo-500 px-2 py-4'>ملک</th>
                <th className='border border-indigo-500 px-2 py-4'>تاریخ</th>
                <th className='border border-indigo-500 px-2 py-4'>وضعیت</th>
                <th className='border border-indigo-500 px-2 py-4'>تغییر وضعیت</th>
            </tr>
        </thead>
        <tbody>
            {myVisitRequests.map((req,index)=> <tr className='odd:bg-indigo-200 even:bg-indigo-100' key={index}>
                <td className='text-center border border-indigo-600 py-2 px-2'># {index+1}</td>
                <td className='text-center border border-indigo-600 py-2 px-2'>{req.Property.district} {req.Property.area} متری</td>
                <td className='text-center border border-indigo-600 py-2 px-2'>{req.visitedDate}</td>
                <td className='text-center border border-indigo-600 py-2 px-2'>  <span className={`text-white px-4 py-0.5 rounded-lg ${req.status === 'pending' ? "bg-orange-400" : req.status === 'accepted' ? "bg-emerald-600" : "bg-red-600"}`}>  {req.status === 'pending' ? "درحال بررسی" : req.status === 'accepted' ? "تاییدشده" : "رد شده"} </span></td>
                <td className='text-center border border-indigo-600 py-2 px-2'> {req.status !== 'pending' ? "---" : <form action={cancelVisitRequest.bind(null,req.propertyId)}>
                    <button type='submit' className='bg-red-600 hover:bg-red-600/80 duration-200 text-white px-4 py-1 rounded-lg cursor-pointer'>لغو درخواست</button>
                    </form>} </td>
            </tr>)}
        </tbody>
    </table>
  )
}

export default MyVisitRequests