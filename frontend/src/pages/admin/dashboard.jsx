import { useEffect, useState } from "react";
import API from "../../components/api";

function Admindashboard() {
    const [userdata, setUserdata]=useState([]);
    useEffect(()=>{
            const getdata =async()=>{
                try{
                    const response= await API.get("/api/users/getusers")
                    if (response.data.success) {
                        setUserdata(response.data.data);
                        console.log("Users fetched successfully");
                    }
                    else {
                        console.log("Failed to fetch users");
                    }
                }catch(error){
                    console.error(response.data.data)
                }
            }
            getdata();
    },[])

    return (  
        <div>
            Admin Dashboard
            <table>
                <thead>
                    <th>S.No </th>
                    <th>user id </th>
                    <th>name </th>
                    <th>email </th>
                    <th>age </th>
                </thead>
                <tbody>
                    {userdata.map((user,index)=>(
                        <tr key={user._id}>
                            <td>{index+1}</td>
                            <td>{user._id}</td>
                            <td>{user.name}</td>
                            <td>{user.email}</td>
                            <td>{user.age}</td>
                        </tr>
                    ))}
                    <tr></tr>
                </tbody>
            </table>
        </div>
    );
}

export default Admindashboard;