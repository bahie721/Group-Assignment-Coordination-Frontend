import GroupCard from './AssignmentCard.jsx'
import React, { useState, useEffect } from 'react'
import { fetchAssignments } from '../services/authService'
import styles from './HomeContent.module.css'

function HomeContent(){

    const [assignments, setGroups] = useState([]);
    // const [loading, setLoading] = useState(false);

    useEffect(
        () => {
            const loadGroups = async () => {
                try{
                    const { response, data } = await fetchAssignments();
                    // if (loading) return <p>Loading groups...</p>;

                    if(response.ok){
                        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
                        const userAssignments = data.filter(assignment => assignment.creator === currentUser.username);
                        setGroups(userAssignments);
                    }
                }
                catch (error){
                    alert(error);
                }
                // finally{
                //     setLoading(false);
                // }
            };

            loadGroups();
        }, []);

    return(
        <>
            <div className={styles.container}>
                {assignments.length === 0 ? 
                    (<h2>No assignment yet</h2>) : 
                    (assignments.map((assignment) => (
                        <GroupCard key={assignment.id} title={assignment.assignmentName} description={assignment.assignmentDescription}/>
                    )))}
            </div>
        </>
    );
}

export default HomeContent