import {Link} from "react-router-dom"
import "./index.css"

const Header=()=>{
    return(
        <nav className="nav-container">
            <ul className="list-container">
                <li>
                    <Link className="items-heading" to="/">Home</Link>
                </li>
                <li>
                    <Link className="items-heading" to="/about">About</Link>
                </li>
                <li>
                    <Link className="items-heading" to="/contact">Contact</Link>
                </li>
            </ul>
        </nav>
    )
    
}

export default Header