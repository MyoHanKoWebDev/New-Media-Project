import React, { useEffect, useState } from "react";
import axios from "../../api/axios";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { useContext } from "react";
import { UserContext } from "../context/UserContext";

const CreateNews = () => {

  let {name} = useContext(UserContext)
  
  console.log(name);
  //CreateNew
  let { id } = useParams();
  let navigate = useNavigate();
  let [title, setTitle] = useState("");
  let [description, setDescription] = useState("");
  let [author, setAuthor] = useState("");
  let [type, setType] = useState("");
  let [error, setError] = useState([]);

  const submitNew = async (e) => {
    try {
      e.preventDefault(); //to prevet reload page

      let news = { title, description, author, type };

      let res;

      if (id) {
        res = await axios.patch("/api/news/"+id, news);
      } else {
        res = await axios.post("/api/news", news);
      }

      if (res.status == 200) {
        navigate("/");
      }
    } catch (e) {
      setError(Object.keys(e.response.data.errors));
    }
  };

  //updateCreate
  //http://localhost:3000/api/news/68aff4900447392e1798034

  useEffect(() => {
    const fetchData = async () => {
      if (id) {
        let news = await axios.get("/api/news/" + id);
        if (news.status == 200) {
          setTitle(news.data.title);
          setDescription(news.data.description);
          setAuthor(news.data.author);
          setType(news.data.type);
        }

        console.log(news);
      }
    };

    fetchData();
  }, [id]);

  return (
    <div className="flex items-center justify-center p-8 ">
      <div className="bg-white shadow-lg rounded-lg p-8 w-full max-w-2xl">
        <h1 className="text-2xl font-bold text-gray-800 mb-8">
          {id ? "Edit" : "Create"} New
        </h1>

        <ul className="list-disc px-6">
          {!!error.length &&
            error.map((er, i) => (
              <li key={i} className="text-red-600 text-sm mb-2">
                {er} field is required!
              </li>
            ))}
        </ul>
        <form action="" onSubmit={submitNew}>
          <div className="mt-5">
            <label className="block text-sm font-medium text-gray-700">
              Title
            </label>
            <input
              type="text"
              className="mt-1 block w-full border border-gray-300 rounded-md
                    shadow-sm p-2"
              placeholder="Enter Title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="mt-5">
            <label className="block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              rows="5"
              type="text"
              className="mt-1 block w-full border border-gray-300 rounded-md
                    shadow-sm p-2"
              placeholder="Enter Description..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="mt-5">
            <label className="block text-sm font-medium text-gray-700">
              Author
            </label>
            <input
              type="text"
              className="mt-1 block w-full border border-gray-300 rounded-md
                    shadow-sm p-2"
              placeholder="Enter Author..."
              value={author}
              onChange={(e) => setAuthor(e.target.value)}
            />
          </div>

          <div className="mt-5">
            <label className="block text-sm font-medium text-gray-700">
              Types
            </label>
            <div className="flex space-x-2 items-center">
              <input
                type="text"
                className="mt-1 block w-full border border-gray-300 rounded-md
                        shadow-sm p-2"
                placeholder="Enter Author..."
                value={type}
                onChange={(e) => setType(e.target.value)}
              />
              <button className="bg-green-600 py-2 px-4 mt-1 text-white rounded-md hover:bg-green-700 transition">
                +
              </button>
            </div>
          </div>

          <div>
            <button
              className="w-full bg-green-600 py-2 px-4 mt-5 text-white rounded-md hover:bg-green-700 
                    transition "
            >
              {id ? "Update" : "Create"} New
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateNews;
