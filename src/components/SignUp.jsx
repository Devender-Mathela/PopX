import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

const SignUp = () => {

  const {name,setName,number,setNumber,email,setEmail,pass,setPass,companyName,setCompanyName,error,handleSignUp}=useContext(UserContext)

  return (
    <div className="md:p-4 flex items-center justify-center ">
      <div className="flex flex-col md:w-[375px] bg-[#f7f8f9] w-full md:shadow-2xl border-0 rounded-2xl h-screen p-4 gap-4">
        <h1 className="text-3xl font-bold">
          Create your <br /> PopX account
        </h1>
        <div className="flex flex-col gap-6 mt-4">
          <div className="relative w-full border-2 border-gray-300 rounded-lg">
            <label
              htmlFor="name"
              className="absolute -top-[15px] left-[10px] bg-[#f7f8f9] px-[10px] py-[1px] text-[15px] font-medium text-blue-700"
            >
              Full Name<span className="text-red-400 font-bold">*</span>
            </label>
            <input
              className="w-full border-none  border-gray-300 py-2 px-3 pt-2  text:lg focus:outline-none "
              type="text"
              value={name}
              onChange={(e)=>setName(e.target.value)}
              required
              id="name"
              placeholder="Enter your name"
            />
          </div>
          <div className="relative w-full border-2 border-gray-300 rounded-lg">
            <label
              htmlFor="phone"
              className="absolute -top-[15px] left-[10px] bg-[#f7f8f9] px-[10px] py-[1px] text-[15px] font-medium text-blue-700"
            >
              Phone number<span className="text-red-400 font-bold">*</span>
            </label>
            <input
              className="w-full border-none  border-gray-300 py-2 px-3 pt-2  text:lg focus:outline-none "
              type="number"
              value={number}
              onChange={(e)=>setNumber(e.target.value)}
              required
              id="phone"
              placeholder="Enter your phone number"
            />
          </div>
          <div className="relative w-full border-2 border-gray-300 rounded-lg">
            <label
              htmlFor="mail"
              className="absolute -top-[15px] left-[10px] bg-[#f7f8f9] px-[10px] py-[1px] text-[15px] font-medium text-blue-700"
            >
              Email Address<span className="text-red-400 font-bold">*</span>
            </label>
            <input
              className="w-full border-none  border-gray-300 py-2 px-3 pt-2  text:lg focus:outline-none "
              type="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
              id="mail"
              placeholder="Enter email address"
            />
          </div>
          <div className="relative w-full border-2 border-gray-300 rounded-lg">
            <label
              htmlFor="password"
              className="absolute -top-[15px] left-[10px] bg-[#f7f8f9] px-[10px] py-[1px] text-[15px] font-medium text-blue-700"
            >
              Password<span className="text-red-400 font-bold">*</span>
            </label>
            <input
              className="w-full border-none  border-gray-300 py-2 px-3 pt-2  text:lg focus:outline-none "
              type="password"
              value={pass}
              onChange={(e)=>setPass(e.target.value)}
              required
              id="password"
              placeholder="Enter password"
            />
          </div>
          <div className="relative w-full border-2 border-gray-300 rounded-lg">
            <label
              htmlFor="companyName"
              className="absolute -top-[15px] left-[10px] bg-[#f7f8f9] px-[10px] py-[1px] text-[15px] font-medium text-blue-700"
            >
              Company Name
            </label>
            <input
              className="w-full border-none  border-gray-300 py-2 px-3 pt-2  text:lg focus:outline-none "
              type="text"
              value={companyName}
              onChange={(e)=>setCompanyName(e.target.value)}
              id="companyName"
              placeholder="Enter Company Name"
            />
          </div>
          <div>
            <h2>Are you an Agency?<span className="text-red-400 font-bold">*</span></h2>
            <div className="flex flex-row gap-8">
              <div className="flex gap-3 mt-4">
                <input className="w-5 h-5" type="radio" name="choice" id="yes" defaultChecked value="yes" />
                <label htmlFor="yes" className="text-sm font-medium text-gray-700">Yes</label>

              </div>
              <div className="flex gap-3 mt-4">
                <input className="w-5 h-5" type="radio" name="choice" id="no"  value="no" />
                <label htmlFor="no" className="text-sm font-medium text-gray-700">No</label>
              </div>
            </div>
          </div>
        </div>
        {error && (
        <p className="text-red-600 text-sm font-medium">{error}</p>
      )}
        <button className="w-full mt-[8rem] bg-blue-700 text-white font-medium py-3" 
        onClick={handleSignUp}>Create Account</button>
      </div>
    </div>
  );
};



export default SignUp;
