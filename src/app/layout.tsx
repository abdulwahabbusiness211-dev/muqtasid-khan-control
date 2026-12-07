import "./globals.css";import type {Metadata} from "next";
export const metadata:Metadata={title:"OBSIDIAN — Private Control Room",description:"Muqtasid Khan portfolio administration"};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en"><body>{children}</body></html>}
