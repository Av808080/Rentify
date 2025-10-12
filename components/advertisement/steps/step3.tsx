import Input from "@/components/ui/Input"
import { StepProps } from "@/types/stepProps.type"

const Step3 = ({ data, onChange ,errors }: StepProps) => {
  return (
    <>
      <h2 className='font-bold text-2xl my-4'>لطفا اطلاعات زیر را تکمیل کنید.</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-10">
        <Input type="number" name="number_of_bedrooms" onChange={onChange} value={String(data.number_of_bedrooms)} label="تعداد اتاق خواب" error={errors?.number_of_bedrooms} />
        <Input type="number" name="construction_year" onChange={onChange} value={String(data.construction_year)} label="سال ساخت" error={errors?.construction_year} />
        <Input type="number" name="area" onChange={onChange} value={String(data.area)} label="متراژ بنا" error={errors?.area} />
        <Input type="number" name="infrastructure_area" onChange={onChange} value={String(data.infrastructure_area)} label="متراژ زیربنا" error={errors?.infrastructure_area} />
        {data.type === 'Apartment' && <>
          <div className="relative">
            <select name="geoLocation" className="outline-none border border-gray-500 focus:border-primary peer px-4 pb-1.5 pt-2.5 rounded-lg w-full" onChange={onChange} value={data.geoLocation || "empty"} >
              <option value="empty" hidden></option>
              <option value="North"> شمالی </option>
              <option value="South" > جنوبی </option>
            </select>
            <label className="absolute peer-focus:-top-2 peer-focus:right-2 right-5 -top-2 bg-white duration-200 px-1 text-gray-600 text-sm peer-focus:text-primary" >موقعیت جغرافیایی</label>
            <span className='text-red-600 text-sm'>{errors?.geoLocation}</span>
          </div>
          <Input type="number" name="floor" onChange={onChange} value={String(data.floor)} label="طبقه" error={errors?.floor} />
          <Input type="number" name="all_floors" onChange={onChange} value={String(data.all_floors)} label="تعداد کل طبقات" error={errors?.all_floors} />
          <Input type="number" name="apartment_per_floor" onChange={onChange} value={String(data.apartment_per_floor)} label="تعداد واحد در هر طبقه" error={errors?.apartment_per_floor} />
        </>}
      </div>
    </>
  )
}

export default Step3