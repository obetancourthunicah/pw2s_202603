import Outlet from './Outlet';
import SideBar from './SideBar';
import TopBar from './TopBar';
import CourseSchedule from './modules/CourseSchedule';
const Page = ()=>{
    return (<>
            <SideBar />
            <section className="flex min-w-0 flex-1 flex-col gap-6">
                <TopBar />
                <Outlet>
                    <CourseSchedule />
                </Outlet>
            </section>
        </>);
}
export default Page;