import styles from './002LoginPage.module.css'
import { Link } from 'react-router-dom'

function LoginPage(){
    return(
        <>
            <div className={styles.container}>
            <h1 className={styles.welcome}>Login Page</h1>
            <input type="text" placeholder='Enter username' className={styles.inp}/>
            <input type="password" placeholder="Enter password" className={styles.inp}/>
            <Link to="/home">
                <button className={styles.loginBtn}>Login</button>
            </Link>
            <Link to="/register">
                <button className={styles.forgetBtn}>Forgot Password</button>
            </Link>

            <Link to="/register">
                <button className={styles.createAccBtn}>Create new account</button>
            </Link>
            </div>
        </>
    );

}

export default LoginPage