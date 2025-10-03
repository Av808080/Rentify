"use client"
import { deleteProperty } from '@/lib/actions/deleteProperty'
import { PropsWithChildren, useState } from 'react'
import Modal from '../ui/Modal'
import toast from 'react-hot-toast'

const DeleteButton = ({ id , className , children  }: { id: string , className:string } & PropsWithChildren) => {
    const [isModalOpen, setIsModalOpen] = useState(false)
    return (
        <form action={async () => {
            setIsModalOpen(false)
            const res = await deleteProperty(id)
            if (res)
                toast.success("آگهی با موفقیت حذف شد.")
            else
                toast.error("حذف آگهی با خطا مواجه شد. \n دقایقی دیگر تلاش کنید.")
        }}>
            <button type='button' title='برای حذف آگهی کلیک کنید.' onClick={() => setIsModalOpen(true)} className={className}>{children}</button>
            {isModalOpen && <Modal closeModal={() => setIsModalOpen(false)}>
                <div className='flex flex-col gap-6'>
                    <h1 className='text-lg font-bold'>آیا از حذف این آگهی اطمینان دارید؟</h1>
                    <div className='flex gap-4'>
                        <button type='button' className='flex-1 rounded-md py-2 font-semibold text-white cursor-pointer bg-red-600 hover:bg-red-600/80 duration-200' onClick={() => setIsModalOpen(false)} >لغو</button>
                        <button type='submit' className='flex-1 rounded-md py-2 font-semibold text-white cursor-pointer bg-emerald-600 hover:bg-emerald-600/80 duration-200'>تایید</button>
                    </div>
                </div>
            </Modal>}
        </form>
    )
}

export default DeleteButton