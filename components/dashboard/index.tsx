import { getAuth } from '@/lib/getAuth'
import Sidebar from './sidebar';
import EditProfile from './edit-profile';
 
const Dashboard = async ({ mode }: { mode: string }) => {
    const user = await getAuth()
    return (
        <main className='flex gap-6 my-6'>
            <Sidebar mode={mode} user={user!} />
            {
                mode === ""
            }
            <EditProfile user={user!} />
            
        </main>
    )
}

export default Dashboard