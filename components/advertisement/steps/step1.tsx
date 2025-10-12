import Input from '@/components/ui/Input'
import { StepProps } from '@/types/stepProps.type'

const Step1 = ({ data, onChange ,errors }: StepProps) => {
  return (
    <div className='flex flex-col gap-6'>
      <h2 className='font-bold text-2xl my-4'>لطفا اطلاعات زیر را تکمیل کنید.</h2>
      <div className="relative flex flex-col gap-1">
        <select name="type" className="outline-none border border-gray-500 focus:border-primary peer px-4 pb-1.5 pt-2.5 rounded-lg w-full" onChange={onChange} value={data.type || "empty"} >
          <option value="empty" hidden></option>
          <option value="Villa" > ویلا </option>
          <option value="Apartment" > آپارتمان </option>
          <option value="Villa_Apartment"> خانه ویلایی </option>
        </select> <label className="absolute peer-focus:-top-2 peer-focus:right-2 right-5 -top-2 bg-white duration-200 px-1 text-gray-600 text-sm peer-focus:text-primary" >نوع ملک</label>
        <span className='text-red-600 text-sm'> {errors?.type} </span>
      </div>
      <Input name='mortgage_value' label='مبلغ رهن' value={String(data.mortgage_value)} onChange={onChange} placeholder={`مثلا ${(250000000).toLocaleString("fa-IR")} تومان`} type='number' error={errors?.mortgage_value} />
      <Input name='rent_value' label='مبلغ اجاره' value={String(data.rent_value)} onChange={onChange} placeholder={`مثلا ${(15000000).toLocaleString("fa-IR")} تومان`} type='number' error={errors?.rent_value} />

    </div>
  )
}

export default Step1