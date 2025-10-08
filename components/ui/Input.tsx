"use client"
import { ChangeEvent, useState } from 'react'
import Image from 'next/image'

type Props = {
    placeholder?: string
    name: string
    type?: "text" | "number" | "tel" | 'password'
    defaultValue?: string
    value?: string
    label: string
    onChange?: (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void
    error?: string,
    isClearable?: boolean
    clearInput?: (name:string) => void
}

const Input = ({ label, onChange, name, error, defaultValue, placeholder, type = "text", value, isClearable, clearInput }: Props) => {
    const [showPassword, setShowPassword] = useState(false)
    return (
        <div className='relative'>
            {isClearable && <button onClick={()=>clearInput?.(name)} className='absolute top-3 left-3 rounded-full bg-slate-300 w-6 h-6 flex justify-center items-center cursor-pointer'>&times;</button>}
            {type === "password" && <Image className='absolute left-2 top-3' src={`/svgs/eye-${showPassword ? "hide" : "show"}-password.svg`} onClick={() => setShowPassword(s => !s)} alt='' width={20} height={20} />}
            <input type={type !== "password" ? type : showPassword ? "text" : "password"} name={name} id={name} defaultValue={defaultValue} placeholder={placeholder} value={value} onChange={onChange} className='outline-none border border-gray-500 focus:border-primary peer px-4 pb-2 pt-3 rounded-lg w-full appearance-none'  />
            <label htmlFor={name} className='absolute peer-focus:-top-2 peer-focus:right-2 right-5 -top-2 bg-white duration-200 px-1 text-gray-600 text-sm peer-focus:text-primary'>{label}</label>
            {error && <p className='text-red-600 text-sm mt-1'> {error}</p>}
        </div>
    )
}

export default Input