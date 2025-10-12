import { StepProps } from "@/types/stepProps.type"

const Step5 = ({data , onChange , errors}:StepProps) => {
  return (
    <>
      <h2 className='font-bold text-2xl mb-6'>توضیحات تکمیلی</h2>
      <textarea name="descriptions" value={data.descriptions} onChange={onChange} className='resize-none w-full px-4 py-2 ring ring-gray-500 focus:ring-primary outline-none rounded-lg' rows={8} placeholder="توضیخات خود را اینجا بنویسید." />
      <p className="text-gray-400">*نیازی به قرار دادن شماره تلفن نیست.*</p>
      <span className="text-sm text-red-600"> {errors?.descriptions}</span>
      <div className="flex flex-col gap-3 my-2">
        <div className="flex gap-2 items-center">
          <input name="is_empty" type="radio" checked={data.is_empty} value={"true"} onChange={onChange} className="accent-primary cursor-pointer" />
          <label htmlFor="">ملک تخلیه و آماده بازدید است.</label>
        </div>
        <div className="flex gap-2 items-center">
          <input name="is_empty" type="radio" checked={!data.is_empty} value={"false"} onChange={onChange} className="accent-primary cursor-pointer" />
          <label htmlFor="">ملک در اجاره است.</label>
        </div>
      </div>
    </>
  )
}

export default Step5