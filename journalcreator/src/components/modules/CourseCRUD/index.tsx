import { useState, useEffect } from 'react';
import { Link, useParams, useMatch, useNavigate } from 'react-router';
import { getCourses, getCoursesById, saveCourse, type Courses, type CoursesArray } from "./courseStore";



export const CoursesList = ()=>{
 const [searchValue, setSearchValue] = useState<string>("");
 const [filteredList, setFilterList] = useState<CoursesArray>(getCourses());

 useEffect(
    ()=>{
        if (/^\s*$/.test(searchValue)) {
            setFilterList(getCourses());
        } else {
            setFilterList(
                getCourses().filter(
                    (crs)=>{
                        return crs.name.toLowerCase().includes(searchValue.trim().toLowerCase()) ||
                            crs.id.toLowerCase().includes(searchValue.trim().toLowerCase());
                    }
                )
            );
        }
    },
    [searchValue]
 );

 return (
    <>
        <h2>CourseList</h2>
        <section className="flex flex-col table">
            <div className="flex flex-row gap-4 py-1 header">
                <div className="flex-1">
                    Search
                    <input
                        className="w-full px-4 py-2 border border-primary-400 rounded-2xl"
                        name="searchBtn"
                        value={searchValue}
                        onChange={(e)=>setSearchValue(e.target.value)}
                    />

                </div>
            </div>
            <div className="flex flex-row gap-4 py-1 header">
                <div className="basis-1/5">Id</div>
                <div className="flex-1">Course</div>
                <div className="basis-1/5">Credits</div>
            </div>
            {
                filteredList.map((crs) => {
                    return (
                        <div key={crs.id}  className="flex flex-row gap-4 py-1 row">
                            <div className="basis-1/5">{crs.id}</div>
                            <Link to={`/courses/dsp/${crs.id}`} className="flex-1">{crs.name}</Link>
                            <div className="basis-1/5">{crs.creditos}</div>
                        </div>
                    );
                })
            }
        </section>
    </>
 )
}

export const CourseForm = ()=>{
    const {
        mode,
        id
    } = useParams();
    const isNew = useMatch("/courses/new");

    const [crsid, setCrsId] = useState<string>("");
    const [crsName, setCrsName] = useState<string>("");
    const [crsCredits, setCrsCredits] = useState<number>(3);

    const navTo = useNavigate();

    useEffect(
            ()=>{
                if(id && mode){
                    const crs = getCoursesById(id);
                    if (crs) {
                        setCrsId(crs.id);
                        setCrsName(crs.name);
                        setCrsCredits(crs.creditos);
                    }
                }

            }
        ,
        [id, mode]
    );

return (
    <>
        <h2>CourseForm</h2>
        <section>
            {isNew && (<div>Is in New Mode</div>)}
            {mode && (<div> Mode: {mode}</div>)}
            {id && (<div> Id: {id}</div>)}

            <div>
                <label htmlFor='id'>Id</label>
                <input type="text" value={crsid} onChange={(e)=>setCrsId(e.target.value)}
                    readOnly={((!isNew)) as boolean}
                    id="id"/>
            </div>
            <div>
                <label htmlFor='name'>Name</label>
                <input type="text" value={crsName} onChange={(e)=>setCrsName(e.target.value)}
                    readOnly={((mode==="dsp" || mode==="del")) as boolean}
                    id="name"/>
            </div>
            <div>
                <label htmlFor='creditos'>Créditos</label>
                <input type="number" value={crsCredits} onChange={(e)=>setCrsCredits(Number(e.target.value))}
                    readOnly={((mode==="dsp" || mode==="del")) as boolean}
                    id="creditos"/>
            </div>
            {
            (isNew ||mode==="upd") &&
                <div>
                    <button onClick={(e)=>{
                        e.preventDefault();
                        e.stopPropagation();
                        let updCrs : Courses = {
                            id: crsid,
                            name: crsName,
                            creditos: crsCredits
                        }
                        saveCourse(updCrs);
                        navTo("/courses");
                    }}> Guardar</button>
                </div>
            }
        </section>
    </>
)
}