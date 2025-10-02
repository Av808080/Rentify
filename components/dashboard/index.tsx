import { getAuth } from '@/lib/getAuth'
import Sidebar from './sidebar';
import EditProfile from './edit-profile';
import SpinnerContainer from '../shared/SpinnerContainer';
import MyAdvertisement from './my-advertisement';
import SavedAdvertisement from './saved-advertisement';

const Dashboard = async ({ mode }: { mode: string }) => {
    const user = await getAuth()
    return (
        <main className='flex gap-6 my-6'>
            <Sidebar mode={mode} user={user!} />
            <section className='flex-4/5'>
                {mode === "edit-profile" && <EditProfile user={user!} />}
                {mode === "my-advertisement" && <>
                    <h2 className='text-2xl font-extrabold mb-8'>آگهی های من</h2>
                    <SpinnerContainer><MyAdvertisement /></SpinnerContainer>
                </>
                }
                {mode === "saved-advertisement" && <>
                    <h2 className='text-2xl font-extrabold mb-8'>آگهی های ذخیره شده</h2>
                    <SpinnerContainer><SavedAdvertisement /></SpinnerContainer>
                </>
                }
            </section>
        </main>
    )
}

export default Dashboard