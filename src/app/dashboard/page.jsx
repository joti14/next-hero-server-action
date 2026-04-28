import { auth } from '@/lib/auth';
import { redirect } from 'next/navigation';
import { headers } from 'next/headers';

const DashboardPage = async() => {
    const session = await auth.api.getSession({
        headers: await headers()
    });

    console.log("Session data in DashboardPage", session)
    const user = session?.user;
    if(!user){
        redirect('/auth/signin');
    }

    return (
        <div>
            <h2>this is dashboard page</h2>
        </div>
    );
};

export default DashboardPage;