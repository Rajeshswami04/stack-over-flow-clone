"use client"
import { useAuthStore } from '@/store/Auth'
import React from 'react'

function LoginPage() {
    const {login}=useAuthStore();
    const [isLoading,setLoading]=React.useState(false);
    const [error,setError]=React.useState("");

    const handleSubmit=async(e:React.FormEvent<HTMLFormElement>)=>{
        e.preventDefault();
        const formData=new FormData(e.currentTarget);
        const email=formData.get("email");
        const password=formData.get("password");

        if(!email||!password){
            setError(()=>"please fill all fields");
            return
        }
        setError(()=>"")
        setLoading(()=>true);        
      const loginresponse=  await login(email.toString(),password.toString());
      if(loginresponse.error){
        setError(()=>"error in login in (auth) ")
      }
      setLoading(()=>false);  
    }
  return (
    <div>
      
    </div>
  )
}

export default LoginPage
