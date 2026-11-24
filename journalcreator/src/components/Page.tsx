import Outlet from './Outlet';
import SideBar from './SideBar';
import TopBar from './TopBar';
import CourseSchedule from './modules/CourseSchedule';
const Page = ()=>{
    return (<>
            <SideBar />
            <section className="w-full flex-1">
                <TopBar />
                <Outlet>
                    <CourseSchedule />
                </Outlet>
            </section>
        </>);
}
export default Page;