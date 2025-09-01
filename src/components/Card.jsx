import { useNavigate } from "react-router-dom";


export default function Card({ item, index, category }) {
const navigate = useNavigate();
return (
<div
className="bg-gray-800 p-4 rounded-lg shadow hover:shadow-lg cursor-pointer"
onClick={() => navigate(`/${category}/${index + 1}`)}
>
<h2 className="text-xl font-bold mb-2">{item.title || item.name}</h2>
<p className="text-sm">{item.director ? `Director: ${item.director}` : null}</p>
<p className="text-sm">{item.release_date ? `Release: ${item.release_date}` : null}</p>
</div>
);
}