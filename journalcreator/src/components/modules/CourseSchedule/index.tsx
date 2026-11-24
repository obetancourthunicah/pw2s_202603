import EventDetails from "./EventDetails";
import TodaysDashboard from "./TodaysDashborad";

const CourseSchedule = ()=>{
    return (
        <section className="flex gap-4 min-h-0 h-full">
            <div className="min-h-0 h-full w-1/2">
                <div className="text-2xl font-bold">Courser Schedule</div>
                <TodaysDashboard />
            </div>
            <EventDetails />
        </section>
    )
}

export default CourseSchedule;