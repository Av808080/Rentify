"use client"
import { useOptimistic } from 'react'
import Image from 'next/image'
import { saveProperty } from '@/lib/actions/saveProperty'

const LikeButton = ({ id, isSaved }: { id: string, isSaved: boolean }) => {
    
    const [optimisticLike, setOptimisticLike] = useOptimistic(isSaved)
    return (
        <form action={async () => { setOptimisticLike(l => !l); await saveProperty(id) }}> <button type='submit' className='absolute top-3 right-3 bg-white w-7 h-7 rounded-full flex justify-center items-center cursor-pointer'>
            <Image src={`/svgs/${optimisticLike ? "red" : "white"}-heart.svg`} width={18} height={18} alt="" />
        </button> </form>
    )
}

export default LikeButton