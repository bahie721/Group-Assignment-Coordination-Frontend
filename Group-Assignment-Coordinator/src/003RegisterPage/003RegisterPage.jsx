import styles from './003RegisterPage.module.css'
import { Link } from 'react-router-dom'

function RegisterPage(){

     return(
        <>
            <div className={styles.container}>
            <h1 className={styles.welcome}>Create new account</h1>
            <input type="text" placeholder='Enter first name' className={styles.inp}/>
            <input type="text" placeholder='Enter last name' className={styles.inp}/>
            <input type="text" placeholder="Enter email" className={styles.inp}/>
            <input type="password" placeholder="Enter password" className={styles.inp}/>
            <Link to="/confirm">
                <button className={styles.loginBtn}>Create account</button>
            </Link>
            <Link to="/login">
                <button className={styles.forgetBtn}>Already have an acoount</button>
            </Link>
            </div>
        </>
    );


}

export default RegisterPage