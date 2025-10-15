import {createContext, useState,useEffect,useContext} from 'react'; 

const TaskContext = createContext();

export function useTaskContext(){
    return useContext(TaskContext);
}

export default function TaskProvider({children}){
    //first create a state
    const [tasks, setTasks] = useState([]);

    //useEffect to store and retrieve the data from storage

    //retrieval
    useEffect(getLocalStorage,[]); //empty array bc only called once

    function getLocalStorage(){
        const storedTasks = localStorage.getItem("tasks");
        if(storedTasks && storedTasks !== "undefined"){
            setTasks(JSON.parse(storedTasks));
        }
    }

    //setting
    useEffect(setLocalStorage, [tasks]);

    function setLocalStorage(){
        localStorage.setItem("tasks", JSON.stringify(tasks))
    }

    //update the task array
    function addTask({name, dueDate, description}){
        setTasks(prev => [...prev, {name, dueDate, description}]);
    }

    function removeTask(taskName){
        setTasks(prev => prev.filter(task => task.name !== taskName))
    }

    const returnFunctions = {
        tasks,
        addTask,
        removeTask
    }

    return <TaskContext.Provider value={returnFunctions}>
        {children}
    </TaskContext.Provider>
}