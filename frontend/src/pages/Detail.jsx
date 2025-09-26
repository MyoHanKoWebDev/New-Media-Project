import axios from "../../api/axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

const Detail = () => {
  const { id } = useParams();
  const [news, setNews] = useState({});
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSingleData = async () => {
      try {
        let res = await axios.get(`/api/news/${id}`);

        if (res.status == 200) {
          setNews(res.data);
        }
      } catch (e) {
        console.error("Erro fetching news" + e);
      } finally {
        setIsLoading(false);
      }
    };
    fetchSingleData();
  }, [id]);

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg text-gray-500">Loading...</p>
      </div>
    );
  }

  if (!news) {
    return (
      <div className="flex justify-center items-center h-screen">
        <p className="text-lg text-red-500">News not found.</p>
      </div>
    );
  }
  return (
    <div className="  p-6 flex justify-center">
      <div className="bg-white shadow-md rounded-lg max-w-2xl w-full p-6">
        <h1 className="text-2xl font-bold text-gray-800 mb-4">{news.title}</h1>
        <p className="text-gray-600 mb-3">{news.description}</p>

        <div className="text-sm text-gray-500 space-y-1 mb-6">
          <p>
            <span className="font-semibold">Author:</span>{" "}
            {news.author || "Unknown"}
          </p>
          <p>
            <span className="font-semibold">Created At:</span>{" "}
            {new Date(news.createdAt).toLocaleString()}
          </p>
          <p>
            <span className="font-semibold">Type:</span>{" "}
            {news.type || "General"}
          </p>
        </div>

        <button
          onClick={() => navigate(-1)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          ← Back
        </button>
      </div>
    </div>
  );
};

export default Detail;
