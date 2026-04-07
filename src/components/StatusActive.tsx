import { statusAvailable } from "@/utils/export.env";
import { useEffect, useState } from "react";

interface StatusActiveProps {
    textColor?: string;
    backgroundColor?: string;
}

const StatusActive = ({ textColor, backgroundColor } : StatusActiveProps) => {

    const [statusActive, setStatusActive] = useState(false);

    useEffect(() => {
        setStatusActive(statusAvailable)
    }, [statusAvailable])

    return (
        <>
            <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-emerald-500/20 ${statusActive ? (textColor || "text-emerald-500") : "text-red-500"} `}>
                {statusActive
                    ? <>
                        <span className={`w-1.5 h-1.5 rounded-full ${backgroundColor ? backgroundColor : "bg-emerald-500"} animate-pulse`} />
                        Available
                    </>
                    : <>
                        <span className={`w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse`} />
                        Not Available
                    </>
                }
            </span>
        </>
    )
}

export default StatusActive