import {redirect} from "next/navigation";import {currentAdmin} from "@/lib/auth";import Dashboard from "./ui";
export default async function Page(){const admin=await currentAdmin();if(!admin)redirect("/login");return <Dashboard email={admin.email}/>}
