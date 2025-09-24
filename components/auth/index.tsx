"use client"
import Image from 'next/image'
import Link from 'next/link'
import { useActionState, useEffect } from 'react'
import Input from '../ui/Input'
import { AuthMode } from '@/types/AuthMode'
import { login } from '@/lib/actions/auth'
import toast from 'react-hot-toast'
import { redirect } from 'next/navigation'
import MiniSpinner from '../ui/MiniSpinner'

const Auth = ({ mode }: { mode: AuthMode }) => {
    const [state, formAction, isPending] = useActionState(login.bind(null, mode), undefined)
    useEffect(() => {
        if (state?.ack === 1) {
            toast.success("با موفقیت وارد شدید.")
            redirect("/")
        }
        else if (state?.ack === 0)
            toast.error("خطای پشت صحنه رخ داد. \n لطفا چند ثانیه دیگر امتحان کنید")
    }, [state?.ack])
    return (
        <main className='flex gap-6 my-6 justify-center 2xl:gap-12'>
            <form action={formAction} className='md:flex-1/2 flex flex-col gap-6 px-4 max-w-lg md:max-w-xl mx-auto w-full'>
                <Image src='/svgs/logo1.svg' className='block mx-auto' alt='logo' width={230} height={80} />
                <h1 className='font-bold text-3xl text-center mb-2 mt-1'>{mode === 'login' ? "ورود به رنتیفای" : "ثبت نام در رنتیفای"}
                </h1>
                {mode === "register" && <div className='grid max-[420px]:grid-cols-1 grid-cols-2 gap-4'>
                    <Input name='firstName' label='نام' error={state?.errors.firstName} defaultValue={state?.values.firstName} />
                    <Input name='lastName' label='نام خانوادگی' error={state?.errors.lastName} defaultValue={state?.values.lastName} />
                </div>}
                <Input name='phone' label='تلفن همراه' type='tel' error={state?.errors.phone} defaultValue={state?.values.phone} />
                <Input name='password' label='رمزعبور' type='password' error={state?.errors.password} defaultValue={state?.values.password} />
                {mode === 'register' && <div className='flex items-center gap-2'>
                    <input type='checkbox' name='rulesAccepted' className='accent-primary cursor-pointer' defaultChecked={state?.values.acceptedRules} />
                    <label htmlFor=""> با قوانین <span className='text-primary font-semibold'>رنتی فای</span> موافق هستم.</label>
                    {state?.errors.acceptedRules && <p className='text-red-500'> {state?.errors.acceptedRules}</p>}
                </div>}
                <button className='bg-primary py-2 rounded-lg hover:bg-primary/80 disabled:opacity-50 cursor-pointer text-white duration-200 flex justify-center gap-4'
                    disabled={isPending}>{mode === 'login' ? 'ورود' : 'ثبت نام'}
                    {isPending && <MiniSpinner />}  </button>
                <Link className='text-primary block text-center' href={mode === 'login' ? "/auth?mode=register" : "/auth?mode=login"}>
                    {mode === "login" ? "برای ساخت حساب کلیک کنید." : "از قبل حسابی دارید؟"}
                </Link>
                <div className='flex flex-col gap-4'>
                    <p className='text-center text-gray-600'>یا ورود از طریق</p>
                    <div className='flex justify-center items-center gap-4'>
                        {["google", "facebook", "linkedin"].map(item => <Image src={`/svgs/${item}.svg`} alt='' key={item} width={32} height={32} />)}
                    </div>
                </div>
            </form>
            <section className='flex-1/2 hidden md:flex'>
                <Image src='/svgs/login.svg' alt='' className='w-full h-full' width={636} height={392} />
            </section>

        </main>
    )
}

export default Auth