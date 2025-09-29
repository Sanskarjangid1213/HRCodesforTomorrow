import { Grid3x2, TableOfContents } from "lucide-react";
import Card from "./Card";
import { useEffect, useState } from "react";
import Table from "./Table";
import { useGetPostsQuery, type Post } from "../Store/Servises/Api";
import { usePagination } from "../Store/hooks/usePagination";
import Pagination from "./pagination";
// import Pagination from "./Pagination";

const Dashboard = () => {
  const [view, setView] = useState(true);
  const { data, isLoading } = useGetPostsQuery();
  const [posts, setPosts] = useState<Post[]>([]);

  useEffect(() => {
    if (data) setPosts(data);
  }, [data]);

  const handleRemove = (id: number) => {
    setPosts((prev) => prev.filter((item) => item.id !== id));
  };

  const { currentData, currentPage, goToPage } = usePagination(posts || [], 6);

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Sidebar */}
      <nav className="bg-gray-100 w-1/4 shadow-xl h-full flex flex-col gap-8 py-10 px-8">
        {/* Profile Card */}
        <div className="bg-white p-5 shadow-md rounded-lg flex flex-col items-center text-center">
          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
            className="w-16 h-16 rounded-full mb-3 object-cover"
          />
          <h1 className="font-bold text-gray-800">Hi Reader,</h1>
          <p className="text-gray-600 text-sm">Here’s your News!</p>
        </div>

        {/* View Toggle */}
        <div className="bg-white p-5 shadow-md rounded-lg flex flex-col items-center gap-4">
          <h2 className="font-semibold text-gray-800">View Toggle</h2>
          <div className="border-2 border-gray-300 rounded-md flex justify-center w-full overflow-hidden">
            <button
              className={`flex-1 p-3 flex justify-center ${
                view ? "bg-green-300" : "hover:bg-gray-100"
              }`}
              onClick={() => setView(true)}
            >
              <Grid3x2 />
            </button>
            <button
              className={`flex-1 p-3 flex justify-center ${
                !view ? "bg-green-300" : "hover:bg-gray-100"
              }`}
              onClick={() => setView(false)}
            >
              <TableOfContents />
            </button>
          </div>
        </div>

        {/* Feedback Card */}
        <div className="bg-white p-5 shadow-md rounded-lg text-center flex flex-col items-center gap-3">
          <h3 className="font-semibold text-gray-800">Have a Feedback?</h3>
          <button className="bg-green-300 text-black font-medium py-2 px-4 rounded-lg shadow hover:bg-green-400 transition">
            We’re Listening!
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {isLoading && (
          <div className="flex justify-center items-center h-full">
            <p className="text-gray-500">Loading...</p>
          </div>
        )}

        {!isLoading && (
          <div className="flex-1 overflow-y-auto p-6">
            {view ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {currentData?.map((item) => (
                  <Card
                    key={item.id}
                    id={item.id}
                    title={item.title}
                    body={item.body}
                    onRemove={handleRemove}
                  />
                ))}
              </div>
            ) : (
              <Table data={currentData} />
            )}
          </div>
        )}

        {/* Pagination */}
        <div className="p-4 border-t bg-white shadow">
          <Pagination currentPage={currentPage} goToPage={goToPage} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
