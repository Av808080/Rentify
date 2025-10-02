import Dashboard from '@/components/dashboard'

const DashboardPage = async ({searchParams}:{searchParams:Promise<{mode:string}>}) => {
  const mode = (await searchParams).mode ||"edit-profile"
  return (
    <Dashboard mode={mode} />
  )
}

export default DashboardPage