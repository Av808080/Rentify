import { User } from '@/types/user.type'
import DeleteButton from '../shared/delete-button'
import VisitRequest from './VisitRequest'
import Image from 'next/image'

const ContactOwner = ({ isMyProperty, id, owner, phone }: { id: string, isMyProperty: boolean, owner: User, phone: string | undefined }) => {
    return (
        <div className='flex flex-col gap-4 sticky top-6'>
            <div className='flex gap-4 items-center justify-center'>
                <Image src={owner.avatar || '/images/unknown-avatar.png'} width={72} height={72} className='rounded-full object-center object-cover w-20 h-20' alt='' />
                <span className='font-bold text-gray-800 text-lg'>{owner.firstName} {owner.lastName}</span>
            </div>
            {!isMyProperty && <div className='flex gap-6'>
                <button className='text-primary flex-1 flex items-center gap-2 justify-center cursor-pointer' title={`تماس با ${phone}`}>
                    <Image src={'/svgs/phone.svg'} alt='' width={24} height={24} />
                    تماس</button>
                <button className='text-primary flex-1 flex items-center gap-2 justify-center cursor-pointer' title={`پیام به ${phone}`}>
                    <Image src={'/svgs/comments.svg'} alt='' width={24} height={24} />
                    پیام</button>
            </div>}
            {isMyProperty ?
                <DeleteButton id={id} className='bg-red-600/90 text-white rounded-md py-2 w-full cursor-pointer hover:bg-red-600/80 duration-200'>حذف</DeleteButton> :
                <VisitRequest id={id} />
            }
        </div>
    )
}

export default ContactOwner