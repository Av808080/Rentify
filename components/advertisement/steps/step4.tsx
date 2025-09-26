import { Facilities } from '@/constants/facilities'
import { StepProps } from '@/types/stepProps.type'

const Step4 = ({ data, onChange }: StepProps) => {
  return (
    <>
      <h2 className='font-bold text-2xl mb-2'>تجهیزات و امکانات</h2>
      <div className='grid sm:grid-cols-3 grid-cols-2 gap-4'>
        {Facilities.map(facility => <div key={facility.id} className='flex gap-1 items-center'>
          <input name='facilities' type='checkbox' className='accent-primary w-4 h-4 cursor-pointer' onChange={onChange} value={facility.title} checked={data.facilities?.includes(facility.title)} />
          <label htmlFor="">{facility.title}</label>
        </div>)}
      </div>
    </>
  )
}

export default Step4