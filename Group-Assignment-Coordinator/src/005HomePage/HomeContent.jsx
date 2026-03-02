import GroupCard from './GroupCard.jsx'
import React, { useState, useEffect } from 'react'
import { fetchGroups } from '../services/authService'

function HomeContent(){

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
            <div>
                {groups.length === 0 ? 
                    (<h2>No groups yet</h2>) : 
                    (groups.map((group) => (
                        <GroupCard key={group.id} title={group.groupName} description={group.groupDescription}/>
                    )))}
            </div>
        </>
    );
}

export default HomeContent