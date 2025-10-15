import {useTaskContext} from "../context/ToDoContext"

export default function ToDoForm(){
    const {addTask} = useTaskContext();


    function handleSubmit(e){
        const form = e.target;

        //prevents the page from refreshing


        //get the addTask function
        const dueDate = Date();

        const newTask = {
            name: form.taskName.value,
            dueDate: form.dueDate.value,
            description: form.taskDescription.value,
            complete: false
        }
        
        addTask(newTask);

        form.reset();
    }
    
    return(
        <dialog id="my_modal_1" className="modal">
                <div className="modal-box w-max">
                    <h3 className="font-bold text-lg pb-3">Task Details!</h3>
                    <div className="" >
                        <form name="taskForm" method="dialog" onSubmit={handleSubmit} className="flex flex-col">
                        {/* if there is a button in form, it will close the modal */}
                            <label className="label">Task</label>
                            <input 
                                type="text" 
                                name = "taskName"
                                className="input"  
                                placeholder="Groceries..." 
                                required/>

                            <label className="label">Due Date</label>
                            <input type="date" 
                                   className="input" 
                                   name = "dueDate"
                                   required/>

                            <label className="label">Description</label>
                            <textarea
                                   className="textarea"
                                   name = "taskDescription"
                                   required/>

                            <button type="submit" className="btn btn-neutral mt-4">Add Task</button>
                        </form>
                    </div>
                </div>
        </dialog>

        
    )
}