import { PropsWithChildren, useEffect } from 'react'

type ModalProps = PropsWithChildren & {
    closeModal: () => void
}

const Modal = ({ children, closeModal }: ModalProps) => {
    useEffect(() => {
        const originalStyle = window.getComputedStyle(document.body).overflow
        document.body.style.overflow = "hidden"
        return () => {
            document.body.style.overflow = originalStyle
        }
    }, [])
    return (
        <div className='w-full h-screen fixed inset-0 flex justify-center items-center z-50'>
            <div className='fixed inset-0 bg-gray-800/60 z-50 backdrop-blur-[2px]' onClick={closeModal} />
            <div className='z-50 bg-white px-6 pt-7 pb-4 relative shadow-md shadow-gray-700 rounded-lg max-h-[90vh] overflow-auto'>
                <button className='absolute top-0 right-2 mb-2 text-3xl font-semibold cursor-pointer' onClick={closeModal}>&times;</button>
                {children}
            </div>
        </div>
    )
}

export default Modal
