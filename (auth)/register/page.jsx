"use client"
import React from 'react'
import { useAuthStore } from '@/store/Auth';
const RegisterPage  = () => {
  const {createAccount,login}=useAuthStore();
  const [isLoading , setLoading]=React.useState("")
  const [error,setError]=React.useState("")
  const handleSubmit=async(e)=>{
    e.preventDefault();
    const formData=new FormData(e.currentTarget);
    const firstname=formData.get("firstname");
    const lastname=formData.get("lastname");
    const email=formData.get("email");
    const password=formData.get("password");

    if(!firstname || !lastname || !email || !password){
        setError(()=>"Please fill out all the fields")
        return 
    }
    setLoading(true);
    setError("");
    const response=await createAccount(
        `${firstname} ${lastname}`,
        email?.toString(),
        password?.toString()
    )
    if(response.error){
        setError(()=>response.error)
    }
    const loginResponse=await login(email.toString(),password.toString())
    if(loginResponse.error){
        setError(()=>loginResponse.error)
    }
    setLoading(false);
} 
  return (
    <div>
      
    </div>
  )
}
export default RegisterPage 
