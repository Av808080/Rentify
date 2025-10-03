import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

const NotFoundPage = () => {
  return (
    <main className='flex items-center flex-col gap-6'>
        <Image src={'/svgs/not-found.svg'} alt='صفحه مورد نظر پیدا نشد.' width={600} height={400} />
        <h1 className='text-2xl font-bold'>ملک مورد نظر پیدا نشد!</h1>
        <Link href='/rent' className='bg-primary px-4 py-2 rounded-md font-semibold text-white hover:bg-primary/90 duration-200'>بازگشت به صفحه املاک</Link>
    </main>
  )
}

export default NotFoundPage