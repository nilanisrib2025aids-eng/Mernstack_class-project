import React, { useState, useEffect } from "react";
import API from "../components/api";

function Profile() {
    const [user,setUser]=useState({});
    const fetchUser=async()=>{
        try {
            const token=localStorage.getItem("token");
            const res=await API.get("/api/users/getuserbyId",{
                headers:{
                    Authorization:`Bearer ${token}`
                }
            });
            if (res.data.success) {
                setUser(res.data.data);
            }
        } catch (error) {
            console.log(error);
        }
    };
    useEffect(()=>{
        fetchUser();
    }, []);
    return (
        <div>
            <h1>My Profile</h1>
            <div>Name:{user.name}</div>
            <div>Email:{user.email}</div>
            <div>Age:{user.age}</div>
            <div>Role:{user.role}</div>
        </div>
    );
}

export default Profile;