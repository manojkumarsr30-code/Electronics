import "./globals.css";import Shell from "@/components/layout/Shell";
export const metadata={title:"Voltkart | Electronics store",description:"Shop electronics and compatible accessories."};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en-IN" suppressHydrationWarning><body><Shell>{children}</Shell></body></html>}
