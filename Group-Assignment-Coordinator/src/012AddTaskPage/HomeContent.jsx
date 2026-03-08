import styles from './HomeContent.module.css'
import TaskCard from './TaskCard.jsx'
import React, { useState, useEffect } from 'react'
import { fetchTasks } from '../services/authService.js'
import { useNavigate } from 'react-router-dom'

function HomeContent(){

    const navigate = useNavigate();

    const [tasks, setTasks] = useState([]);

    useEffect(() => {
        const loadTasks = async () => {
            try{
                const { response: tasksResponse, data: tasksData } = await fetchTasks();
                // const { response: assignmentsResponse, data: assignmentsData } = await fetchAssignments();

                if(!tasksResponse.ok) return;
                // if(!assignmentsResponse.ok) return;

                const currentAssignment = JSON.parse(localStorage.getItem("currentAssignment"));
                if(!currentAssignment) return;
                // const currentAssignment = assignmentsData.find(a => a.id === currentAss.id);
                // if(!currentAssignment) return;

                const currentTasks = tasksData.filter(t => t.parentAssignment === currentAssignment.id);
                
                setTasks(currentTasks);
            }
            catch(error){
                alert(error.message);
            }
        }; loadTasks();
    },[]);

    const goToDetail = (task) => {
        localStorage.setItem("currentTask", JSON.stringify({
            id: task.id
        }));
        navigate("/taskDetail");
    }

    return (
        <>
            <h1 className={styles.myh1}>Tasks</h1>
            {tasks.length === 0 ? 
                (<h3 className={styles.nullTask}>NO TASKS!</h3>) : 
                (tasks.map(task => (<div key={task.id} onClick={() => goToDetail(task)}>
                    <TaskCard passedTask={task}/>
                                    </div>)))
            }
        </>
    );
}

export default HomeContent