import GroupCard from './GroupCard.jsx'
import React, { useState, useEffect } from 'react'
import { fetchGroups } from '../services/authService'
import styles from './HomeContent.module.css'
import { useNavigate  } from 'react-router-dom'


function HomeContent(){

    const navigate = useNavigate();

     const handleClick = (group) => {
           localStorage.setItem("currentGroup", JSON.stringify({
                    id: group.id
                }));
        navigate("/group");
    }

    const [groups, setGroups] = useState([]);
    // const [loading, setLoading] = useState(false);

    useEffect(
        () => {
            const loadGroups = async () => {
                try{
                    const { response, data } = await fetchGroups();
                    // if (loading) return <p>Loading groups...</p>;

                    if(response.ok){
                        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
                        const userGroups = data.filter(group => group.creator === currentUser.username);
                        setGroups(userGroups);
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
                {groups.length === 0 ? 
                    (<h2>No groups yet</h2>) : 
                    (groups.map((group) => (
                        <div key={group.id} onClick={() => handleClick(group)}>
                            <GroupCard title={group.groupName} description={group.groupDescription}/>
                        </div>
                    )))}
            </div>
        </>
    );
}

export default HomeContent