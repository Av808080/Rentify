import Link from 'next/link'
import Image from 'next/image'

const NotFound = () => {
  return (
     <main className='flex flex-col items-center gap-4 mb-6 py-4'>
        <Image src='/svgs/not-found.svg' alt='صفحه موردنظر یافت نشد.' width={651} height={430} />
        <h2 className='font-bold text-2xl text-center'>صفحه‌ی  مورد نظر یافت نشد!</h2>
        <p className='text-gray-700 text-center text-sm sm:text-lg'>این صفحه در رنتی‌فای یافت نشد. لطفا به صفحه اصلی مراجعه کنید تا املاک مورد نظر خود را پیدا کنید</p>
        <Link href='/' className='bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 duration-200'>بازگشت به صفحه اصلی</Link>
    </main>
  )
}

export default NotFound