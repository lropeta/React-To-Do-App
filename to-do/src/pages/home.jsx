import ToDoItem from '../components/ToDoItem'
import {Link} from 'react-router-dom'


export default function Home(){
    return(
        <div className="parent-div">
            <div className="hero bg-base-200 min-h-screen">
                <div className="hero-content text-center">
                    <div className="max-w-md">
                        <h1 className="text-5xl font-bold">Track your Tasks!</h1>
                        <p className="py-6">
                            Keep track of all your to-do list items items!
                        </p>
                        <Link to='/to-do' className="btn btn-primary">Get Started</Link>
                    </div>
                </div>
            </div>
        </div>
    )
}