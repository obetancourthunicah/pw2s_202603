import {Routes, Route } from 'react-router';
import Page from './components/Page';
import CourseSchedule from './components/modules/CourseSchedule';
import { CoursesList } from './components/modules/CourseCRUD';

const Router = ()=>{
    return (
        <Routes>
            <Route element={<Page/>}>
                <Route path="/" element={<CourseSchedule/>} />
                <Route path="/courses" element={<CoursesList/>} />
            </Route>
        </Routes>
    );
}

export default Router;