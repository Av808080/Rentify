import Image from 'next/image'

const Sidebar = () => {
    return (
        <aside className="lg:flex flex-col justify-between flex-1/4 py-12 hidden">
            <div className="flex flex-col gap-4">
                <h2 className="font-extrabold text-4xl text-center">ثبت آگهی</h2>
                <p className="text-gray-600 ">آگهی ملکت رو اینجا ثبت کن و به راحتی مستاجر پیدا کن!</p>
            </div>
            <Image src='/svgs/amico.svg' alt="" width={250} height={245} />
        </aside>
    )
}

export default Sidebar