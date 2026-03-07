import AssignmentCard from './AssignmentCard.jsx'
import React, { useState, useEffect } from 'react'
import { fetchAssignments } from '../services/authService'
import styles from './HomeContent.module.css'
import { useNavigate } from 'react-router-dom'

function HomeContent(){

    const navigate = useNavigate();

    const handleClick = (assignment) => {
        localStorage.setItem("currentAssignment", JSON.stringify({
            assignmentName: assignment.assignmentName,
            assignmentDescription: assignment.assignmentDescription,
            id: assignment.id,
            parentGroup: assignment.parentGroup
        }));

        navigate("/addTask");
    }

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
                        const currentGroup = JSON.parse(localStorage.getItem("currentGroup"));
                        if (!currentUser || !currentGroup) return;
                        const userAssignments = data.filter(assignment => assignment.parentGroup === currentGroup.id);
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
                        <div key={assignment.id} onClick={(assignment) => handleClick(assignment)}>
                            <AssignmentCard title={assignment.assignmentName} description={assignment.assignmentDescription}/>
                        </div>
                    )))}
            </div>
        </>
    );
}

export default HomeContent