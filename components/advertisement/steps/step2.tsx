import Map from "@/components/map"
import Input from "@/components/ui/Input"
import { LocationSelector, StepProps } from "@/types/stepProps.type"

const Step2 = ({ data, onChange, onSetLocation ,errors }: StepProps & LocationSelector) => {
    return (
        <div className="flex flex-col gap-4">
            <h2 className='font-bold text-2xl my-4'>لطفا اطلاعات زیر را تکمیل کنید.</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-6">
                <div className="relative flex flex-col gap-1">
                    <select name="city" className="outline-none border border-gray-500 focus:border-primary peer px-4 pb-1.5 pt-2.5 rounded-lg w-full" onChange={onChange} value={data.city || "empty"} >
                        <option value="empty" hidden></option>
                        <option value="Tehran"> تهران </option>
                        <option value="Karaj" > کرج </option>
                    </select> <label className="absolute peer-focus:-top-2 peer-focus:right-2 right-5 -top-2 bg-white duration-200 px-1 text-gray-600 text-sm peer-focus:text-primary" >شهر</label>
                    <span className="text-red-600 text-sm">{errors?.city}</span>
                </div>
                <Input name="district" label="محله اصلی" value={data.district || ""} onChange={onChange} error={errors?.district} />
                <div className="sm:col-span-2" >
                    <Input name="address" label="آدرس" value={data.address || ""} onChange={onChange} error={errors?.address} />
                </div>
            </div>
            <div className="h-48 w-full shadow-md shadow-gray-400 rounded-lg ring ring-slate-400">
                <Map onSetLocation={onSetLocation} lat={data.lat } lng={data.lng} />
            </div>
                <span className="text-red-600 text-sm">{errors?.lat}</span>

        </div>
    )
}

export default Step2