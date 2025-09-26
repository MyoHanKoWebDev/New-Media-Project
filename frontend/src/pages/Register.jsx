import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "../../api/axios";

const Register = () => {
  let [name, setName] = useState("");
  let [email, setEmail] = useState("");
  let [password, setPassword] = useState("");
  let [error, setError] = useState([]);
  let navigate = useNavigate();

  const register = async (e) => {
    e.preventDefault();
    let data = { name, email, password };

    //http://localhost:3000/api/users/register

    await axios
      .post("/api/users/register", data , {withCredentials:true})
      .then((res) => {
        if (res.status == 200) {
          navigate("/");
        }
      })
      .catch((e) => {
        setError(e.response.data.errors);
      });
  };

  return (
    <div>
      <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">
        <div className="mt-10 sm:mx-auto sm:w-full sm:max-w-sm">
          <form
            onSubmit={register}
            method="POST"
            className="space-y-6 bg-white shadow-lg rounded-md p-8"
          >
            <h2 className="text-center text-2xl/9 font-bold tracking-tight text-black">
              Sign Up
            </h2>
            <div>
              <label
                
                className="block text-sm/6 font-medium text-gray-500"
              >
                Name
              </label>
              <div className="mt-2">
                <input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  type="name"
                  className="appearance-none shadow border border-green-600 rounded w-full px-3 
                  py-2 text-gray-600 focus:outline-none"
                  placeholder="Enter Name..."
                />
                {!!(error && error.name) && <p className="text-red-600 text-sm">{error.name.msg}</p> }
              </div>
            </div>

            <div>
              <label
               
                className="block text-sm/6 font-medium text-gray-500"
              >
                Email address
              </label>
              <div className="mt-2">
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  className="appearance-none shadow border border-green-600 rounded w-full px-3 
                  py-2 text-gray-600 focus:outline-none"
                  placeholder="example@gmail.com"
                />
                {!!(error && error.email) && <p className="text-red-600 text-sm">{error.email.msg}</p> }
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between">
                <label
                 
                  className="block text-sm/6 font-medium text-gray-500"
                >
                  Password
                </label>
              </div>
              <div className="mt-2">
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  className="appearance-none shadow border border-green-600 rounded w-full px-3 
                  py-2 text-gray-600 focus:outline-none"
                  placeholder="Enter Passowrd..."
                />
                {!!(error && error.password) && <p className="text-red-600 text-sm">{error.password.msg}</p> }
              </div>
            </div>

            <div>
              <button
                type="submit"
                className="flex w-full justify-center rounded-md bg-green-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-green-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
              >
                Sign Up
              </button>
            </div>
          </form>

          <p className="mt-10 text-center text-sm/6 text-gray-400">
            You Can?{" "}
            <Link
              to="/login"
              className="font-semibold text-green-400 hover:text-indigo-300"
            >
              Login Here!
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
