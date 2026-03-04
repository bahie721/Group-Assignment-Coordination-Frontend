import styles from './AssignmentCard.module.css'
import { useNavigate } from 'react-router-dom'

function AssignmentCard({ title, description }){

    const navigate = useNavigate();

    const handleClick = () => {
        navigate("/group");
    }

    return (
        <>
            <div className={styles.container} onClick={handleClick}>
                <div className={styles.groupTitle}>
                    Assignmnet name{title.toUpperCase()}
                </div>
                <div className={styles.description}>
                    <pre>
                       details: {description}
                    </pre>
                </div>
            </div>
        </>
    );
}

export default AssignmentCard