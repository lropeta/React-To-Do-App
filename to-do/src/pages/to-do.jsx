import ToDoCard from "../components/ToDoItem"
import ToDoForm from "../components/ToDoForm"
import{useTaskContext} from "../context/ToDoContext"

export default function ToDo(){
    const {tasks, addTask, removeTask} = useTaskContext();
    const taskDisplay = [];
    for(const task of tasks){
        if(!task.complete){
        taskDisplay.push(<ToDoCard task={task} key = {task.name + task.dueDate}/>)
        }
    }
    return(
        <>
            <div className="static">
                <div name = "tasks-grid" className= "grid grid-cols-1 md:grid-cols-3 p-10 gap-3">
                    {tasks.length > 0? taskDisplay : <h1 className="text-center text-2xl font-bold">You have no tasks!</h1>}    
                </div>
                <div className="flex justify-center">
                    
                    <button className="btn btn-primary btn-wide" onClick=
                                                                {()=>document.getElementById('my_modal_1').showModal()}
                                                                >Add New Task</button>
                </div>
                
                {/*add task modal*/}
                <ToDoForm/>

                
            </div>
        </>
    )
}