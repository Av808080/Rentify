import { getAuth } from '@/lib/getAuth'
import Sidebar from './sidebar';
import EditProfile from './edit-profile';
import SpinnerContainer from '../shared/SpinnerContainer';
import MyAdvertisement from './my-advertisement';
import SavedAdvertisement from './saved-advertisement';
import VisitRequestPage from './VisitRequestPage';
import MyVisitRequests from './MyVisitRequests';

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
                {
                    mode === 'visit-request' && <>
                     <h2 className='text-2xl font-extrabold mb-8'>لیست درخواست های بازدید</h2>
                        <SpinnerContainer>
                            <VisitRequestPage />
                        </SpinnerContainer>
                    </>
                } 
                 {
                    mode === 'my-visit-requests' && <>
                     <h2 className='text-2xl font-extrabold mb-8'> لیست درخواست های بازدید من</h2>
                        <SpinnerContainer>
                           <MyVisitRequests />
                        </SpinnerContainer>
                    </>
                }
            </section>
        </main>
    )
}

export default Dashboard