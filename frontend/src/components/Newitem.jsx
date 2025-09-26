import React from "react";
import axios from '../../api/axios'
import { Link } from "react-router-dom";

const Newitem = ({news,deletedNew}) => {

  //http://localhost:3000/api/news/68b5a805ccb605ce266d4326 {_id}
  const deleteNew = async() => {
    let res = await axios.delete("/api/news/"+news._id)

    if(res.status == 200){
      deletedNew(news._id)
    }
    
  }
  return (
    <>
    <div
      className="bg-white rounded-lg shadow-md overflow-hidden"
    >
      <div className="p-6">
        <h2 className="text-2xl text-green-800 font-semibold">{news.title}</h2>
        <p className="text-gray-600 mt-2">{news.description}</p>
      </div>
      <div className="p-6">
        <span className="text-sm text-gray-500">
          Published on : June 20 , 2025
        </span>
        <div className="flex justify-between items-center mt-4">
          <div className="text-sm text-gray-500">Author : {news.author}</div>
          <div className="space-x-3">
            <button onClick={()=> deleteNew()} className="bg-red-700 text-white p-2 shadow-sm rounded-md">Delete</button>
            <Link to={'/updateNews/'+news._id} className="bg-blue-700 text-white p-2 shadow-sm rounded-md">Update</Link>
            <Link to={'/detailNew/'+news._id} className="bg-green-700 text-white p-2 shadow-sm rounded-md">Detail</Link>
          </div>
        </div>
      </div>,
    </div>
    </>
    
  );
};

export default Newitem;
