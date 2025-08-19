import React, { useContext } from "react";
import { UserContext } from "../context/UserContext";

const SignIn = () => {

  const {email,setEmail,pass,setPass,error,handleLogin}=useContext(UserContext)

  return (
    <div className="md:p-4 flex items-center justify-center ">
      <div className="flex flex-col md:w-[375px] bg-[#f7f8f9] w-full shadow-2xl border-0 rounded-2xl h-screen p-4">
        <div className="p-4 flex flex-col gap-3">
          <h1 className="text-3xl font-bold">
            Signin to your
            <br />
            PopX account
          </h1>
          <p className="text-gray-500 text-xl">
            Lorem ipsum dolor sit amet,
            <br />
            consectectur adipiscing elit,
          </p>
        </div>
        <form className="flex flex-col gap-6 mt-4">
          <div className="relative w-full border-2 border-gray-300 rounded-lg">
            <label
              htmlFor="email"
              className="absolute -top-[15px] left-[10px] bg-[#f7f8f9] px-[10px] py-[1px] text-[15px] font-medium text-blue-700"
            >
              Email Address 
            </label>
            <input
              className="w-full border-none  border-gray-300 py-2 px-3 pt-2  text-lg focus:outline-none "
              type="email"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              required
              id="email"
              placeholder="Enter email address"
            />
          </div>
          <div className="relative w-full border-2 border-gray-300 rounded-lg">
            <label
              htmlFor="email"
              className="absolute -top-[15px] left-[10px] bg-[#f7f8f9] px-[10px] py-[1px] text-[15px] font-medium text-blue-700"
            >
              Password
            </label>
            <input
              className="w-full border-none  border-gray-300 py-2 px-3 pt-2  text-lg focus:outline-none "
              type="password"
              value={pass}
              onChange={(e)=>setPass(e.target.value)}
              required
              id="pass"
              placeholder="Enter password "
            />
          </div>
        </form>

        {error && (
        <p className="text-red-600 text-sm font-medium">{error}</p>
      )}


        <div className="py-4 mt-3">
          <button className="w-full py-4 text-white rounded-lg bg-gray-500"
          onClick={handleLogin}>Login</button>
        </div>
      </div>
    </div>
  );
};

export default SignIn;
