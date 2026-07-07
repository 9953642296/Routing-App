import { Link } from "react-router-dom";


function Navbar(){

return(

<nav className="
bg-gray-900
text-white
p-4
flex
justify-between
">


<h1 className="text-xl font-bold">
React Router App
</h1>



<div className="space-x-5">


<Link 
to="/"
className="hover:text-blue-400"
>
Home
</Link>



<Link 
to="/about"
className="hover:text-blue-400"
>
About
</Link>



<Link 
to="/services"
className="hover:text-blue-400"
>
Services
</Link>



<Link 
to="/contact"
className="hover:text-blue-400"
>
Contact
</Link>


</div>


</nav>

)

}


export default Navbar;