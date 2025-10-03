import { PropsWithChildren } from 'react'

type ModalProps = PropsWithChildren & {
    closeModal: () => void
}

const Modal = ({ children, closeModal }: ModalProps) => {
    return (
        <div className='w-full h-screen fixed inset-0 flex justify-center items-center z-50'>
            <div className='fixed inset-0 bg-gray-800/60 z-50 backdrop-blur-[2px]' onClick={closeModal} />
            <div className='z-50 bg-white px-8 pt-7 pb-4 relative shadow-md shadow-gray-700 rounded-lg'>
                <button className='absolute top-0 right-2 mb-2 text-3xl font-semibold cursor-pointer' onClick={closeModal}>&times;</button>
                {children}
            </div>
        </div>
    )
}

export default Modal