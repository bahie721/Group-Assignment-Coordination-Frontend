import styles from './GroupCard.module.css'
// import { deleteGroup } from '../services/authService'
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faTrash } from "@fortawesome/free-solid-svg-icons";


function GroupCard({ title, description }){


    


    return (
        <>
            <div className={styles.container} >
                <div className={styles.groupTitle}>
                    {title.toUpperCase()}
                </div>
                <div className={styles.description}>
                    <pre>
                        {description}
                    </pre>
                </div>
                
            </div>
        </>
    );
}

export default GroupCard

