import {Link} from 'react-router-dom'

export default function NavBar(){
    return(
        <div className="navbar bg-base-100 shadow-sm">
            <div className="flex-1">
                <Link to='/' className="btn btn-ghost text-xl font-bold tracking-widest" >TDL</Link>
            </div>
            <div className="flex-none">
                <ul className="menu menu-horizontal px-1">
                    <li><Link to='/'>Home</Link></li>
                    <li><Link to='/to-do'>To Do</Link></li>
                    <li><Link to='/complete'>Complete</Link></li>
                </ul>
            </div>
        </div>
    )
}