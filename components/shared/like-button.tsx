"use client"
import { useOptimistic } from 'react'
import Image from 'next/image'
import { saveProperty } from '@/lib/actions/saveProperty'

const LikeButton = ({ id, isSaved }: { id: string, isSaved: boolean }) => {

    const [optimisticLike, setOptimisticLike] = useOptimistic(isSaved)
    return (
        <form action={async () => { setOptimisticLike(l => !l); await saveProperty(id) }}
            onClick={(e) => e.stopPropagation()} >
            <button type='submit' className=' bg-white w-7 h-7 rounded-full flex justify-center items-center cursor-pointer'>
                <Image src={`/svgs/${optimisticLike ? "red" : "white"}-heart.svg`} width={20} height={20} alt="" />
            </button> </form>
    )
}

export default LikeButton