import type { FC, PropsWithChildren } from "react";

const Outlet:FC<PropsWithChildren> = ({children})=>{
    return (
        <main className="flex min-w-0 flex-1 flex-col">
            {children}
        </main>
    )
}

export default Outlet;