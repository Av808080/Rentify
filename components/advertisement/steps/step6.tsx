import { UploadButton } from '@/utils/uploadThing'
import Image from 'next/image'
import React from 'react'
import toast from 'react-hot-toast'

const Step6 = ({ onSetImageUrls, imageUrls }: { onSetImageUrls: (imageUrls: string[]) => void, imageUrls: string[] }) => {
  return (
    <>
      <h2 className='font-bold text-2xl mb-6'>تصاویر ملک خود را آپلود کنید.</h2>
      <UploadButton
        endpoint='imageUploader'
        content={{
          button: ({ ready, isUploading }) => {
            if (!ready)
              return "در حال آماده سازی..."
            if (isUploading)
              return null
            return "آپلود تصاویر"
          }, allowedContent: "حداکثر 6 تصویر میتوانید آپلود کنید."
        }}
        onClientUploadComplete={(res) => {
          onSetImageUrls(res.map(img => img.url))

        }}
        onUploadError={(err) => {
          const errMessgae = err.message.split(":").at(1)?.trim();
          if (errMessgae === 'FileCountMismatch')
            toast.error("حداکثر 6 تصویر میتوانید آپلود کنید.")
          else if (errMessgae === 'FileSizeMismatch')
            toast.error("حجم تصاویر ارسالی باید حداکثر 4 مگابایت باشد.")
          else toast.error('آپلود تصاویر با خطا مواجه شد.')
        }}
      />
      {!!imageUrls.length && <div className='grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-8 my-3'>
        {imageUrls.map(imageUrl => <Image src={imageUrl} key={imageUrl} className='object-cover object-center w-full h-full ring ring-gray-400 rounded-sm' alt='' width={260} height={130} />
        )}
      </div>}
    </>
  )
}

export default Step6