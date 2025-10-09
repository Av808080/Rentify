"use client"
import { useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const Navbar = ({ isLoggedIn }: { isLoggedIn: boolean }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const pathname = usePathname()
    const closeMenu = () => setIsMenuOpen(false)
    
    useEffect(() => closeMenu(), [pathname])
    useEffect(() => {
        if (isMenuOpen) {
            document.body.style.overflow = "hidden"
        } else {
            document.body.style.overflow = ""
        }
        return () => {
            document.body.style.overflow = ""
        }
    }, [isMenuOpen])

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth >= 768) closeMenu()
        }
        window.addEventListener("resize", handleResize)
        return () => window.removeEventListener("resize", handleResize)
    }, [])

    return (
        <nav className='flex justify-between items-center gap-2 py-2'>
            {isMenuOpen && (
                <div
                    className='fixed md:hidden inset-0 bg-slate-200/50 w-screen h-screen backdrop-blur-[2px] z-20'
                    onClick={closeMenu}
                />
            )}

            <button
                className='flex flex-col gap-1 cursor-pointer md:hidden'
                onClick={() => setIsMenuOpen(true)}
            >
                <span className='w-8 h-1.5 rounded-lg block bg-black duration-200'></span>
                <span className='w-8 h-1.5 rounded-lg block bg-black duration-200'></span>
                <span className='w-8 h-1.5 rounded-lg block bg-black duration-200'></span>
            </button>

            <Link href='/'>
                <Image src='/svgs/logo1.svg' alt='logo' width={132} height={52} />
            </Link>

            <ul
                className={`flex items-center md:gap-4 font-semibold fixed md:relative top-0 right-0 bg-white md:bg-transparent shadow-lg md:shadow-none h-screen md:h-fit w-1/3 max-[480px]:w-1/2 md:w-fit flex-col md:flex-row gap-8 py-4 overflow-y-scroll md:overflow-visible
                    ${isMenuOpen ? "translate-x-0" : "translate-x-[100%]"} md:translate-x-0 duration-200 z-30`}
            >
                <button className='flex flex-col gap-1 cursor-pointer md:hidden' onClick={closeMenu}>
                    <span className='w-8 h-1.5 rounded-lg block bg-black rotate-45 translate-y-2.5'></span>
                    <span className='w-8 h-1.5 rounded-lg block bg-black -rotate-45'></span>
                </button>

                <li><Link className='hover:text-primary duration-200' href="/rent">رهن و اجاره خانه</Link></li>
                <li><Link className='hover:text-primary duration-200' href="/blogs">بلاگ رنتی فای</Link></li>
                <li><Link className='hover:text-primary duration-200' href="/contact-us">ارتباط با ما</Link></li>
                <li className='md:hidden'><Link className='hover:text-primary duration-200' href='/advertisement'>ثبت آگهی رایگان</Link></li>
                <div className='w-full px-4 sm:px-8 mt-auto md:hidden'>
                    {isLoggedIn ? (
                        <Link href='/dashboard?mode=edit-profile' className='block w-full text-center bg-teal-600 hover:bg-teal-600/90 px-4 py-2 rounded-md text-white duration-200'>
                            حساب من
                        </Link>
                    ) : (
                        <Link href='/auth?mode=login' className='w-full block text-center px-4 py-2 rounded-md text-white duration-200 bg-teal-600 hover:bg-teal-600/90'>
                            ورود | ثبت نام
                        </Link>
                    )}
                </div>
            </ul>

            <div className='md:flex hidden gap-2 items-center'>
                {isLoggedIn ? (
                    <Link href='/dashboard?mode=edit-profile' className='bg-teal-600 hover:bg-teal-600/90 text-white px-4 py-2 rounded-md duration-200'>
                        حساب من
                    </Link>
                ) : (
                    <Link className='bg-teal-600 hover:bg-teal-600/90 duration-200 text-white px-4 py-2 rounded-md' href='/auth?mode=login'>
                        ورود | ثبت نام
                    </Link>
                )}
                <Link href='/advertisement' className='bg-primary px-4 py-2 rounded-md text-white hover:bg-primary/90 duration-200'>
                    ثبت آگهی رایگان
                </Link>
            </div>
        </nav>
    )
}

export default Navbar
