import styles from './TaskCard.module.css'
// import { fetchUsers } from '../services/authService'
// import React, { useState, useEffect } from 'react'


function TaskCard({ passedTask, user }){

    // const [user, setUser] = useState(null);

    // useEffect(() => {
    //     const loadUser = async () => {
    //         try{
    //             const { response, data } = await fetchUsers();
    //             if(!response.ok) return;
    //             const responsible = data.find(u => u.id === passedTask.responsibleMember);
    //             if (responsible){
    //                 setUser(responsible);
    //             }
    //         }
    //         catch(error){
    //             alert(error.message);
    //         }
    //     }; loadUser();
    // }, [passedTask]);

    

    return (
        <>
            <div className={styles.container}>

                <h3 className={styles.headTitle}>{passedTask.taskName}</h3>
                <div className={styles.details}>
                    <pre>Description: {passedTask.taskDescription}</pre>
                    <p>Assigned to:{user?.firstName} {user?.lastName}</p>
                    <p>DeadLine: {passedTask.deadLine}</p>
                    </div>
            </div>
        </>
    );
}

export default TaskCard