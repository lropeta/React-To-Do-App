import {useTaskContext} from "../context/ToDoContext"

export default function ToDoCard({task}){
    const {tasks, removeTask} = useTaskContext()

    function handleDelete(){
        removeTask(task.name)
    }

    function handleComplete(){
        task.complete = true;
    }

    return(
        <div className="card lg:card-side bg-base-100 shadow-sm">
            <div className="card-body">
                <h2 className="card-title font-bold">{task.name}</h2>
                <p><span className="font-bold">Due: </span></p>
                <p className="indent-1">{task.dueDate}</p>
                <p><span className="font-bold">Notes: </span></p>
                <p className="indent-1">{task.description}</p>
                
                <div className="card-actions justify-end">
                    <button 
                        className="btn btn-success"
                        onClick={handleComplete}
                    >
                        Complete
                    </button>
                   
                    <button 
                        className="btn btn-error" 
                        onClick={handleDelete}
                    >
                        Delete
                    </button>
                </div>
            </div>
        </div>
    )
}