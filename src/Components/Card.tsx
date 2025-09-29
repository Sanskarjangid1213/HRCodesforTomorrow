import { X } from "lucide-react";

interface CardProps {
  id: number;
  title: string;
  body: string;
  onRemove: (id: number) => void;
}

const Card = ({ id, title, body, onRemove }: CardProps) => {
  return (
    <div className="relative bg-white p-5 rounded-xl shadow-md flex flex-col sm:flex-row items-start gap-4 w-full">
      {/* Image / Avatar */}
      <img
        src={`https://picsum.photos/seed/${id}/60/60`}
        alt="thumbnail"
        className="w-14 h-14 rounded-full object-cover"
      />

      {/* Content */}
      <div className="flex flex-col flex-1">
        <h2 className="font-semibold text-gray-900 truncate">{title}</h2>
        <p className="text-gray-600 text-sm line-clamp-2">{body}</p>
        <span className="text-xs text-gray-400 mt-2">
          {new Date().toLocaleDateString()} • {new Date().toLocaleTimeString()}
        </span>
      </div>

      {/* Delete button */}
      <button
        className="absolute top-2 right-2 p-1.5 bg-red-100 hover:bg-red-300 rounded-full transition"
        onClick={() => onRemove(id)}
      >
        <X size={16} className="text-red-600" />
      </button>
    </div>
  );
};

export default Card;
