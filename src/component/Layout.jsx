import { Outlet } from "react-router";
import { Navbar } from "./Navbar";
export function Layout(){
    return <>
   <Navbar/>
   <div className="container mt-4">
        <Outlet /> {/* هنا يظهر المحتوى الخاص بالصفحة الحالية */}
      </div>
      <footer className="text-center mt-4">
        &copy; 2026 My React App
      </footer>
    </>
}