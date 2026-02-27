import styles from './004ConfirmationPage.module.css'
import { Link } from 'react-router-dom'

function ConfirmationPage(){

    return(
        <>
            <div className={styles.container}>
            <input className={styles.inp} placeholder="Enter a code"/>
            <Link to="/home">
                <button className={styles.confirmBtn}>Confirm</button>
            </Link>
            </div>
        </>
    );
}

export default ConfirmationPage