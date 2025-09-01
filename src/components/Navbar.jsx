import { NavLink } from "react-router-dom";


export default function Navbar() {
const links = ["films", "people", "planets", "species", "vehicles", "starships"];


return (
<nav className="bg-gray-800 p-4 flex gap-6">
{links.map((link) => (
<NavLink
key={link}
to={`/${link}`}
className={({ isActive }) =>
`capitalize ${isActive ? "text-yellow-400" : "text-white"}`
}
>
{link}
</NavLink>
))}
</nav>
);
}