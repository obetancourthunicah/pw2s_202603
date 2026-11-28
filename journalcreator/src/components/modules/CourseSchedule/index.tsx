import EventDetails from "./EventDetails";
import TodaysDashboard from "./TodaysDashborad";

const CourseSchedule = ()=>{
    return (
        <section className="grid flex-1 gap-6 lg:grid-cols-2">
            <div className="flex min-w-0 flex-1 flex-col gap-5">
                <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Course Schedule</h1>
                <TodaysDashboard />
            </div>
            <EventDetails />
        </section>
    )
}

export default CourseSchedule;