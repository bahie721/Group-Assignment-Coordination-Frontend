import styles from './004ConfirmationPage.module.css'
import { Link } from 'react-router-dom'

function ConfirmationPage(){

    return(
        <>
            <div className={styles.container}>
                <p>We have sent a short code through your email. Check your email and enter the code. In case there is no message in your email inbox, check your spam folder, because email sometimes does that.</p>
                <input className={styles.inp} placeholder="Enter a code"/>
                <Link to="/home">
                    <button className={styles.confirmBtn}>Confirm</button>
                </Link>
            </div>
        </>
    );
}

export default ConfirmationPage