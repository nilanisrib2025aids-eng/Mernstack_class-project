import { Link, Outlet } from "react-router-dom";

function Admin() {
    return ( 
        <>
            <div>Admin</div>
            <nav>
                <Link to={"/admin/dashboard"}>Admin Dashboard|</Link>
                <Link to={"/admin/userdetails"}>Admin User Details|</Link>
                <Link to={"/admin/settings"}>Admin Settings</Link>
            </nav>
        <Outlet/>
        </>
     );
}

export default Admin;