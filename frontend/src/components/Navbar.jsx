import React, { useContext } from "react";
import { Link } from "react-router-dom";
import axios from "../../api/axios";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext";

const Navbar = () => {
  let navigate = useNavigate();
  let { user, dispatch } = useContext(UserContext);

  const logout = async () => {
    let res = await axios.post("/api/users/logout");
    if (res.status == 200) {
      dispatch({ type: "Logout" })
      navigate("/login");
    }
  };

  console.log(name);

  return (
    <div>
      <nav className="bg-green-800 p-4">
        <div className="flex items-center justify-between mx-auto">
          <div className="text-white text-2xl font-semibold px-5">
            <Link to="/" className="text-yellow-50">
              Your New Media world
            </Link>
          </div>
          <div className="space-x-6">
            {user &&
              <>
                <Link to="/" className="text-yellow-50 hover:text-yellow-200 ">
                  Home
                </Link>
                <Link
                  to="/createNews"
                  className="text-yellow-50 hover:text-yellow-200"
                >
                  Create News
                </Link>
              </>

            }


            {!user && (
              <>
                <Link
                  to="/login"
                  className="text-yellow-50 hover:text-yellow-200"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="text-yellow-50 hover:text-yellow-200"
                >
                  Join Now
                </Link>
              </>
            )}

            {!!user && (
              <button
                className="text-yellow-50 hover:text-yellow-200"
                onClick={() => logout()}
              >
                Logout
              </button>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
