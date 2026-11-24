import type { FC, PropsWithChildren } from "react";

const Outlet:FC<PropsWithChildren> = ({children})=>{
    return (
        <main>
            {children}
        </main>
    )
}

export default Outlet;