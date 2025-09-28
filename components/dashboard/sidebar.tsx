import { logout } from '@/lib/actions/auth'
import { User } from '@/types/user.type'
import Image from 'next/image'
import Link from 'next/link'
const Sidebar = ({user ,mode} :{user:User , mode:string}) => {
  return (
     <aside className='flex-1/5 flex flex-col gap-10'>
                <div className='flex items-center gap-2'>
                    <Image src={user?.avatar || "/images/unknown-avatar.png"} alt='avatar' className='rounded-full object-cover border border-gray-400/90 w-16 h-16' width={64} height={64} />
                    <div className='flex flex-col gap-1'>
                        <p className='font-semibold'>{user?.firstName} {user?.lastName}</p>
                        <p className='text-gray-600'>{user?.phone}</p>
                    </div>
                </div>
                <Link className={`flex gap-2.5 items-center px-4 border-r-3 ${mode === "edit-profile" ? "border-primary text-primary " : "border-transparent text-gray-700"} `} href='/dashboard?mode=edit-profile'>
                <Image src='/svgs/profile1.svg' alt='' width={24} height={24} />
                ویرایش اطلاعات</Link>
                <Link className={`flex gap-2.5 items-center px-4 border-r-3 ${mode === "my-advertisement" ? "border-primary text-primary " : " border-transparent text-gray-700"}`} href='/dashboard?mode=my-advertisement'>
                <Image src='/svgs/megaphone.svg' alt='' width={24} height={24} />
                آگهی های من</Link>
                <Link className={`flex gap-2.5 items-center px-4 border-r-3 ${mode === "saved-advertisement" ? "border-primary text-primary" : "border-transparent text-gray-700"}`} href='/dashboard?mode=saved-advertisement'>
                <Image src='/svgs/favorite.svg' alt='' width={24} height={24} />
                آگهی های ذخیره شده</Link>
                <Link className={`flex gap-2.5 items-center px-4 border-r-3 ${mode === "d" ? "border-primary text-primary" :"border-transparent text-gray-700"}`} href='/dashboard?mode=d'>
                <Image src='/svgs/compress.svg' alt='' width={24} height={24} />
                مقایسه املاک</Link>
                <form action={logout}>
                    <button className='flex gap-2.5 items-center text-red-600 px-4 cursor-pointer' title='برای خروج از حساب کاربری خود کلیک کنید.'>
                <Image src='/svgs/exit.svg' alt='' width={24} height={24} />
                        خروج از حساب کاربری
                    </button>
                </form>
            </aside>
  )
}

export default Sidebar