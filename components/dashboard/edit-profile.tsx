"use client"
import { User } from '@/types/user.type';
import Input from '../ui/Input';
import MiniSpinner from '../ui/MiniSpinner';
import Image from 'next/image';
import { useActionState, useEffect } from 'react';
import { deleteAvatar, editProfile } from '@/lib/actions/editProfile';
import toast from 'react-hot-toast';
import AvatarUploader from '../ui/AvatarUploader';

const EditProfile = ({ user }: { user: User }) => {
    const [state, formAction, isPending] = useActionState(editProfile, undefined)
    useEffect(() => {
        if (state?.ack === 1)
            toast.success("اطلاعات با موفقیت به روز شد.")
        else if (state?.ack === 0)
            toast.error(`به روز اطلاعات با خطا مواجه شد. \nلطفا دقایقی دیگر تلاش کنید.`)
    }, [state])

    return (
        <section className='flex-4/5 flex flex-col gap-8'>
            <h2 className='text-2xl font-extrabold'>ویرایش اطلاعات</h2>
            <div className='flex items-end gap-8'>
                <Image src={user.avatar || "/images/unknown-avatar.png"} alt='' width={136} height={136} className='rounded-full object-cover w-36 h-36' />
                <div className='flex flex-col items-center justify-between gap-4'>
                    <AvatarUploader />
                    {user.avatar && <form action={async () => {
                        const { ack } = await deleteAvatar()
                        if (ack === 1)
                            toast.success("تصویر پروفایل با موفقیت حذف شد.")
                        else if (ack === 0)
                            toast.error(`حذف تصویر پروفایل با خطا مواجه شد. \n لطفا دقایقی دیگر تلاش کنید.`)
                    }}>
                        <button className='bg-red-600 text-white font-semibold px-2 py-2 rounded-lg cursor-pointer hover:bg-red-500 duration-200'> حذف تصویر پروفایل</button>
                    </form>}
                </div>
            </div>
            <form action={formAction} className='grid grid-cols-3 gap-x-4 gap-y-8'>
                <Input name='firstName' label='نام' error={state?.errors.firstName} defaultValue={state?.values.firstName || user?.firstName} />
                <Input name='lastName' label='نام خانوادگی' error={state?.errors.lastName} defaultValue={state?.values.lastName || user.lastName} />
                <Input name='job' label='شغل' defaultValue={state?.values.job || user.job} />
                <Input name='phone' label='تلفن همراه' error={state?.errors.phone} defaultValue={state?.values.phone || user.phone} />
                <Input name='email' label='ایمیل' error={state?.errors.email} defaultValue={state?.values.email || user?.email} />
                <Input name='password' label='رمزعبور' error={state?.errors.password} defaultValue={state?.values.password || user.password} />
                <button className='flex items-center gap-2 w-fit bg-primary px-12 py-2.5 rounded-lg text-white cursor-pointer col-span-3 mr-auto hover:bg-primary/90 duration-200 font-semibold disabled:opacity-60' disabled={isPending}>
                    ثبت تغییرات
                    {isPending && <MiniSpinner />}
                </button>
            </form>
        </section>
    )
}

export default EditProfile