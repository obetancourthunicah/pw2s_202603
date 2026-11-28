const store = [
        {
            id:"IF365",
            name:"Curso 1",
            creditos: 3
        },
        {
            id:"IF366",name:"Curso 2",creditos: 3
        },
        {
            id:"IF367",name:"Curso 3",creditos: 3
        },
        {
            id:"IF368",name:"Curso 4",creditos: 3
        }
    ];

export type Courses = {
    id: string,
    name: string,
    creditos:number
};
export type CoursesArray = Array<Courses>;

export const getCourses = ()=>{
    return store;
}

export const getCoursesById = (id:string)=>{
    return getCourses().find((crs)=>crs.id===id);
}

export const saveCourse = ( crs :Courses) => {
    const index = store.findIndex((crsS)=>crsS.id===crs.id);
    if (index > -1 ) {
        store[index] = crs;
    } else {
        store.push(crs);
    }
};