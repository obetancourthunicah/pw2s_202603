import {Outlet} from 'react-router';
import SideBar from './SideBar';
import TopBar from './TopBar';
const Page = ()=>{
    return (<>
            <SideBar />
            <section className="flex min-w-0 flex-1 flex-col gap-6">
                <TopBar />
                <Outlet />
            </section>
        </>);
}
export default Page;