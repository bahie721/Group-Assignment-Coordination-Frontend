import styles from './TaskDetail.module.css'
import React, { useEffect, useState } from 'react'
import { fetchTasks, fetchUsers } from '../services/authService'

function TaskDetail() {

    const [task, setTask] = useState(null);
    const [user, setUser] = useState(null);

    useEffect(() => {
        const loadTasks = async () => {
            try{
                const currentTask = JSON.parse(localStorage.getItem("currentTask"));
                if(!currentTask) return;

                const { response, data } = await fetchTasks();
                if(!response.ok) return;

                const newTask = data.find(d => d.id === currentTask.id);

                setTask(newTask);
            }
            catch(error){
                alert(error.message);
            }
        }; loadTasks();
    }, []);

     useEffect(() => {
            const loadUser = async () => {
                try{
                    const { response, data } = await fetchUsers();
                    if(!response.ok) return;
                    if(!task) return;
                    const responsible = data.find(u => u.id === task.responsibleMember);
                    if (responsible){
                        setUser(responsible);
                    }
                }
                catch(error){
                    alert(error.message);
                }
            }; loadUser();
        }, [task]);

    return (
        <>
            <h1 className={styles.myh1}>Task Detail</h1>
            <div className={styles.detailPart}>
                <p>Description: {task?.taskDescription}</p>
                <p>Assigned to:{user?.firstName} {user?.lastName}</p>
                <p> User username: {user?.username} </p>
                <p>DeadLine: {task?.deadLine}</p>
            </div>
        </>
    );
}

export default TaskDetail