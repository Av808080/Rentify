"use client"
import { changeAvatar } from '@/lib/actions/editProfile'
import { UploadButton } from '@/utils/uploadThing'
import toast from 'react-hot-toast'

const AvatarUploader = () => {
    return (
        <>
            <UploadButton
                endpoint="avatarUploader"
                content={{
                    allowedContent: "تصویری تا حداکثر 4 مگابایت آپلود کنید.",
                    button: ({ ready, isUploading }) => {
                        if (!ready)
                            return "در حال آماده سازی"
                        if (isUploading)
                            return null
                        return "تغییر تصویر پروفایل"
                    }
                }}
                onClientUploadComplete={async (res) => {
                    const {ack} = await changeAvatar(res[0].url)
                    console.log({ ack });
                    if(ack === 1)
                        toast.success("تصویر با موفقیت تعویض شد.")
                    else if(ack === 0)
                        toast.error("خطا در تغییر تصویر پروفایل.")
                }
                }
            />
        </>
    )
}

export default AvatarUploader