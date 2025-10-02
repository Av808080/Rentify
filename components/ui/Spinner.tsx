import React from 'react'

const Spinner = () => {
    return (
        <div className="flex flex-col gap-6 items-center my-6">
            <div className="border-4 border-r-transparent border-b-transparent w-40 h-40 rounded-full border-dashed animate-spin border-primary duration-500">
            </div>
            <p className="text-xl font-bold text-primary">درحال دریافت اطلاعات...</p>
        </div>
    )
}

export default Spinner