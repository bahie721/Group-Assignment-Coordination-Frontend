import styles from './012AddTaskPage.module.css'
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleUser, faBars, faHouse, faPlus } from "@fortawesome/free-solid-svg-icons";

function AddTaskPage(){


     return(
        <>
            <header className={styles.topContainer}>
                           <button className={styles.profile}>
                              <FontAwesomeIcon icon={faCircleUser} />
                           </button>
                           <div className={styles.title}>
                              Group Assignment Coordination
                           </div>
                           <button className={styles.setting}>
                              <FontAwesomeIcon icon={faBars} />
                              {/* drop down menu search and sort */}
                           </button>
            </header>

            <nav className={styles.topNav}>
                           <input type="radio" name="bar" value="home" id="home" className={styles.homeIcon}/>
                              <label htmlFor="home">
                                 <FontAwesomeIcon icon={faHouse} />
                              </label> 
                           {/* home icon and nothing in mind for now */}
                          
                           <input type="radio" name="bar" value="createAssignment" id="createAssignment" className={styles.createAssignment} />
                              <label htmlFor="createAssignment">
                                 <FontAwesomeIcon icon={faPlus} />
                              </label>
                            <input type="radio" name="bar" value="members" id="members" className={styles.homeIcon}/>
                              <label htmlFor="members">
                                 <FontAwesomeIcon icon={faCircleUser} />
                              </label>
            </nav>
        </>
    );


}

export default AddTaskPage





{/* <nav className={styles.topNav}>
                           <input type="radio" name="bar" value="home" id="home" className={styles.homeIcon} checked={selectedPage === "home"} onChange={handleChange}/>
                              <label htmlFor="home">
                                 <FontAwesomeIcon icon={faHouse} />
                              </label> 
                           {/* home icon and nothing in mind for now */}
                          
            //                <input type="radio" name="bar" value="createAssignment" id="createAssignment" className={styles.createAssignment} checked={selectedPage === "createAssignment"} onChange={handleChange}/>
            //                   <label htmlFor="createAssignment">
            //                      <FontAwesomeIcon icon={faPlus} />
            //                   </label>
            //                 <input type="radio" name="bar" value="members" id="members" className={styles.homeIcon} checked={selectedPage === "members"} onChange={handleChange}/>
            //                   <label htmlFor="members">
            //                      <FontAwesomeIcon icon={faCircleUser} />
            //                   </label>
            // </nav> */}