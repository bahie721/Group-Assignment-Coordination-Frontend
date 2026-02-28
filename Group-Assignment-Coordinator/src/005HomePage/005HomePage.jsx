import styles from './005HomePage.module.css'
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser, faBars, faHouse, faPlus } from "@fortawesome/free-solid-svg-icons";


function HomePage(){

     return(
        <>
            <header className={styles.topContainer}>
               <div className={styles.profile}>
                  <FontAwesomeIcon icon={faCircleUser} />
               </div>
               <div className={styles.title}>
                  Group Assignment Coordination
               </div>
               <div className={styles.setting}>
                  <FontAwesomeIcon icon={faBars} />
                  {/* drop down menu search and sort */}
               </div>
            </header>
            <nav className={styles.topNav}>
               <FontAwesomeIcon icon={faHouse} />
               {/* home icon and nothing in mind for now */}
            </nav>

            <main>
               <article className={styles.card}>
                  <section className={styles.assName}>
                     Assignment Name:
                     {/* assignment name in large size */}
                  </section>
                  <section className={styles.details}>
                     Details:
                     {/* assignment details including dead line, members and instructors or other info */}
                  </section>
               </article>
            </main>
            <div className={styles.addBtn}>
               <div><FontAwesomeIcon icon={faPlus} /> <label className={styles.lbl}>Create a new group</label></div>
               <div><FontAwesomeIcon icon={faPlus} /> <label className={styles.lbl}>Join a group</label></div>
               {/* a drop down or any menu that has join and create assignment group */}
            </div>
        </>
     );
}

export default HomePage