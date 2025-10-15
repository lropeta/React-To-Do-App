import ToDoCard from "../components/ToDoItem";
import {useTaskContext} from "../context/ToDoContext"

export default function Complete(){
    const {tasks} = useTaskContext();

    const taskDisplay = [];


    var completeCounter= 0;
    for(const task of tasks){
        if(task.complete){
            completeCounter++;
            taskDisplay.push(<ToDoCard task = {task} key = {task.name + task.date}/>)
        }
    }

    return (
        <>
            <div className="p-5">
                <h1 className="text-center text-2xl font-bold">Complete Tasks: {completeCounter}</h1>
                <div className="grid grid-cols-1 md:grid-cols-3">
                    {taskDisplay}
                </div>
            </div>
        </>
    )
}