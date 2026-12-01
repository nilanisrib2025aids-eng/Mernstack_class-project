import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerschema } from "../components/formschema/registerschema";
import { useNavigate } from "react-router-dom";
import API from "../components/api";

function Register() {
    const navigate=useNavigate();
    const{register,handleSubmit,formState:{errors}}=useForm({
        resolver: zodResolver(registerschema)
    })
    const onSubmit1= async(data)=>{
        console.log(data)
        try{
            const response=await API.post("/api/users/register",data)
            if(response.data.success===true){
                alert("Registration successful");
                navigate("/")
            }
        }
        catch(error){
            console.log(error)
        }
    }
    return ( 
        <div className="h-screen bg-green-100 flex justify-center items-center">
            <form onSubmit={handleSubmit(onSubmit1)}className="bg-white p-5 rounded-3xl shadow-2xl shadow-green-500 w-full max-w-2xl">

                <h2 className="text-2xl font-bold text-bold text-center mb-4">Register</h2>

                <input type="text" placeholder="Enter your name" {...register("name")}className="w-full border border-gray-300 p-2 rounded-2xl mb-2 text-md"/>
                <p className="text-red-500 text-sm mb-3">{errors.name?.message}</p>

                <input type="email" placeholder="Enter your email" {...register("email")}className="w-full border border-gray-300 p-2 rounded-2xl mb-2 text-md"/>
                <p className="text-red-500 text-sm mb-3">{errors.email?.message}</p>

                <input type="password" placeholder="Enter your password" {...register("password")}className="w-full border border-gray-300 p-2 rounded-2xl mb-2 text-md"/>
                <p className="text-red-500 text-sm mb-3">{errors.password?.message}</p>

                <input type="number" placeholder="Enter your age" {...register("age")}className="w-full border border-gray-300 p-2 rounded-2xl mb-2 text-md"/>
                <p className="text-red-500 text-sm mb-3">{errors.age?.message}</p>

                <button type="submit" className="w-full bg-green-500 text-white p-3 font-bold rounded-3xl hover:bg-green-900">Submit</button>
            </form>
        </div>
        
     );
}

export default Register;