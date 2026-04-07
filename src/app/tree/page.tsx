import { Metadata } from "next";
import TreeClient from "./TreeClient";

export const metadata : Metadata = {
    title: "Leo Anggoro | My Tree"
}

export default function TreePage() {
    return (
        <div className="min-h-screen bg-background relative">
            <TreeClient />
        </div>
    )
}