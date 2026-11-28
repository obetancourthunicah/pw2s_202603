import { RiHome2Line, RiFileAddLine } from "react-icons/ri";
import { NavLink } from 'react-router';

const SideBar = ()=>{
    return (
        <section className="sidebar">
            <NavLink to="/" className="sidebar-link active">
                <RiHome2Line size={32}/>
            </NavLink>
            <NavLink to="/courses" className="sidebar-link">
                <RiFileAddLine size={32} />
            </NavLink>
            <NavLink to="/courses/new" className="sidebar-link">
                <RiFileAddLine size={32} />
            </NavLink>
            <div className="sidebar-link">img 4</div>
        </section>
    )
}

export default SideBar;