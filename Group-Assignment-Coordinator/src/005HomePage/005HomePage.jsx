import styles from './005HomePage.module.css'
import React, { useState } from 'react'
// import { Link } from 'react-router-dom'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser, faBars, faHouse, faPlus } from "@fortawesome/free-solid-svg-icons";
import HomeContent from './HomeContent.jsx'
import JoinContent from './JoinContent.jsx'
import CreateContent from './CreateContent.jsx'
import ProfileEdit from '../007ProfileEdit/007ProfileEdit.jsx'


function HomePage(){
   
   const [selectedPage, setPage] = useState("home");

   const handleChange = (e) => {
     setPage(e.target.value);
   }

     return(
        <>
            <header className={styles.topContainer}>
               <input type="radio" name="bar" value="profileEdit" id="profileEdit" className={styles.profileEdit} checked={selectedPage === "profileEdit"} onChange={handleChange}/>
               <label htmlFor="profileEdit">
                     <FontAwesomeIcon icon={faCircleUser} />
                  </label>

               <div className={styles.title}>
                  Group Assignment Coordination
               </div>
               <button className={styles.setting}>
                  <FontAwesomeIcon icon={faBars} />
                  {/* drop down menu search and sort */}
               </button>
            </header>

            <nav className={styles.topNav}>
               <input type="radio" name="bar" value="home" id="home" className={styles.homeIcon} checked={selectedPage === "home"} onChange={handleChange}/>
                  <label htmlFor="home"> Home
                     <FontAwesomeIcon icon={faHouse} />
                  </label> 
               {/* home icon and nothing in mind for now */}
              
               <input type="radio" name="bar" value="join" id="join" className={styles.joinAss} checked={selectedPage === "join"} onChange={handleChange}/>
                  <label htmlFor="join">Join group
                     <FontAwesomeIcon icon={faPlus} />
                  </label>
                  
            
               <input type="radio" name="bar" value="create" id="create" className={styles.createAss} checked={selectedPage === "create"} onChange={handleChange}/>
                  <label htmlFor="create">Create new group
                     <FontAwesomeIcon icon={faPlus} />
                  </label>
               
            </nav>

            <main>
               <div>
                  {selectedPage === "home" && <HomeContent/>}
                  {selectedPage === "join" && <JoinContent setPage={setPage}/>}
                  {selectedPage === "create" && <CreateContent setPage={setPage}/>}
                  {selectedPage === "profileEdit" && <ProfileEdit setPage={setPage}/>}
               </div>
            </main>
        </>
     );
}

export default HomePage








//  <div><FontAwesomeIcon icon={faPlus} /> <label className={styles.lbl}>Create a new group</label></div>
//  <div><FontAwesomeIcon icon={faPlus} /> <label className={styles.lbl}>Join a group</label></div>





//  {assignment.map((ass)=> 
//                   <article className={styles.card}>
//                   <section className={styles.assName}>
//                      Assignment Name: {ass}
//                      {/* assignment name in large size */}
//                   </section>
//                   <section className={styles.details}>
//                      Details:
//                      {/* assignment details including dead line, members and instructors or other info */}
//                   </section>
//                </article>
//                   )}