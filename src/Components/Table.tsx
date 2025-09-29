import { X } from "lucide-react";
import { useState } from "react";
import type { Post } from "../Store/Servises/Api";

type Props = {
  data?: Post[];
};

const Table = ({ data }: Props) => {

  const [posts, setPosts] = useState<Post[]>(data || []);

  const handleRemove = (id: number) => {
    setPosts((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="space-y-4">
      {posts.map((item) => (
        <div
          key={item.id}
          className="flex items-start justify-between p-4 rounded-xl shadow-md border bg-white"
        >
          {/* Left side (Image + content) */}
          <div className="flex items-start space-x-4">
            {/* Circle image */}
            <img
              src={`https://picsum.photos/60/60?random=${item.id}`} // demo img
              alt="post"
              className="w-12 h-12 rounded-full object-cover"
            />

            {/* Text Content */}
            <div>
              <h3 className="font-semibold text-gray-800 line-clamp-1">
                {item.title}
              </h3>
              <p className="text-gray-600 text-sm line-clamp-2">{item.body}</p>
              <p className="text-xs text-gray-400 mt-1">
                Mon, 21 Dec 2020 14:57 GMT
              </p>
            </div>
          </div>

          {/* Delete Button */}
          <button
            onClick={() => handleRemove(item.id)}
            className="text-red-500 hover:bg-red-100 p-2 rounded-full"
          >
            <X />
          </button>
        </div>
      ))}
    </div>
  );
};

export default Table;
