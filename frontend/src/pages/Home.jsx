import React, { useEffect, useState } from "react";
import Newitem from "../components/Newitem";
import Pagination from "../components/Pagination";
import { Navigate, useLocation } from "react-router-dom";
import axios from "../../api/axios";

const Home = () => {
  const [newsData, setNewsData] = useState([]);
  const [dataLink, setDataLink] = useState();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  //http://localhost:5173/?page=1
  let location = useLocation();
  let serach = new URLSearchParams(location.search);
  let page = serach.get("page");
  page = parseInt(page) ? parseInt(page) : 1;

  useEffect(() => {
    let fetchData = async () => {
      try {
        setLoading(true);
        let res = await axios.get("/api/news?page=" + page);

        if (res.status == 200) {
          let data = await res.data;

          setDataLink(data.dataLink);
          setNewsData(data.data);

          window.scroll({ top: 0, left: 0, behavior: "smooth" });
        }
        setLoading(false);
      } catch (e) {
        setError(e.response.data.message);
      }
    };
    fetchData();
  }, [page]);

  let deletedNew = async (_id) => {
    if (newsData.length == 1 && page > 1) {
      navigation.navigate("?page=" + (page - 1));
    } else {
      setNewsData((n) => n.filter((news) => news._id != _id));
    }
  };

  return (
    <>
      {error ? (
        <p className="text-center text-green-600">You need to login</p>
      ) : (
        <div className="space-y-3">
          <div className="mx-auto p-8">
            <div className="space-y-6">
              {loading ? (
                <p className="text-lg text-green-600 text-center">
                  Processing...
                </p>
              ) : (
                !!newsData.length && (
                  // (
                  //   <h2 className="text-center text-green-600 mt-5 text-lg">
                  //     There is no data...
                  //   </h2>
                  // ) :
                  <>
                    {newsData.map((news) => (
                      <Newitem
                        news={news}
                        deletedNew={deletedNew}
                        key={news._id}
                      />
                    ))}
                    {!!dataLink && (
                      <Pagination links={dataLink} page={page || 1} />
                    )}
                  </>
                )
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;

{
  /*  */
}
