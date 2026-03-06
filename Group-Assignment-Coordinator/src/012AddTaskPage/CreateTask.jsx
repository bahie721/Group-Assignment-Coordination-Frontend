import styles from './CreateTask.module.css'
import { fetchAssignments, fetchUsers } from '../services/authService';
import React, { useState, useEffect } from 'react'

function CreateTask(){

    // const [tasks, setTasks] = useState("");
    const [users, setUsers] = useState([]);
    const [taskDetail, setDetail] = useState({
        taskName:"",
        taskDescription:"",
        responsibleMember:"",
        deadLine:"",
        parentAssignment:"",
        id:"",
    });
    const [assignment, setAssignment] = useState();

    const handleChange = async (e) => {
        const { name, value } = e.target;

        setDetail(prev => ({
            ...prev,
            [name]: value
        }));
    }

    useEffect(() => {
        const loadMembers = async (e) => {
            const currentGroup = JSON.parse(localStorage.getItem("currentGroup"));

            try{
                const { response, data } = await fetchUsers();
                if(response.ok){
                    const members = currentGroup.members;
                    const user = data.filter(d => members.includes(d.id));
                    setUsers(user); 
                }
            }
            catch(error){
                alert(error.message);
            }
    }; loadMembers();
    }, []);

    useEffect(() => {
        const loadAssignments = async () => {
            try{
                const { response, data } = await fetchAssignments();

                if(response.ok){
                    const currentAssignment = JSON.parse(localStorage.getItem("currentAssignment"));
                    const filteredAssignment = data.find((g) => g.id === currentAssignment.id);
                    if(filteredAssignment){
                        setAssignment(filteredAssignment);
                    }
                }
                else{
                    alert("Assignment could not be found!");
                }
            }
            catch(error){
                alert ("Unknown error!" + error.message);
            }

        }; loadAssignments();
    },[]);

    const createTask = (e) => {
        e.preventDefault();

    }

    return(
        <>
            <form onSubmit={createTask} className={styles.formContainer}>
                <h1>Create task page</h1>
                <input type="text" name="taskName" placeholder="Enter the task name" value={taskDetail.taskName} onChange={handleChange}/>
                <textarea type="text" name="taskDescription" placeholder="Enter the description" value={taskDetail.taskDescription} onChange={handleChange}/>
                <select>
                    {users.map(u => (<option key={u.id}>{u.firstName}</option>))}
                </select>
                <input type="date" name="deadLine" value={taskDetail.deadLine} placeholder="Set a deadline" onChange={handleChange}/>

                <button type="submit">Create task</button>
            </form>
        </>
    );
}

export default CreateTask

