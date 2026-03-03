import styles from './002LoginPage.module.css'
import { useNavigate, Link } from 'react-router-dom'
import React, { useState } from 'react'
import { checkAcc } from '../services/authService'

function LoginPage(){

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    // const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);

    const handleEmail = (e) => {
        setEmail(e.target.value);
    }

    // const handleUsername = (e) => {
    //     setUsername(e.target.value);
    // }

    const handlePassword = (e) => {
        setPassword(e.target.value);
    }

    const login = async (e) => {
        e.preventDefault();

        const loginInfo = {
            email: email.trim().toLowerCase(),
            // username: username.trim().toLowerCase(),
            password: password,
        };

        if(loading) return;
        setLoading(true);

        try{
            const { response, data } = await checkAcc(loginInfo);
            // const { response, data } = { response: { ok: true }, data: { message: "fake login success" } };

            // if(response.ok){
            //     alert("Login successful!");
            //     navigate("/home");
            // }

            if (response.ok) {
                const user = data[0];   // VERY IMPORTANT PART TO FILTER IT

                localStorage.setItem("currentUser", JSON.stringify({
                    id: user.id,
                    username: user.username,
                    email: user.email
                }));

                navigate("/home");
            }

            else{
                alert(data.message || "Invalid email or password.");
            }
        }
        catch(error){
            alert("Couldn't login! " + error.message);
        }
        finally{
            setLoading(false);
        }
    }

    return(
        <>
            <div className={styles.container}>
                <h1 className={styles.welcome}>Login Page</h1>
                <form className={styles.formContainer} onSubmit={login}>
                    <label className={styles.lbl}>Email:</label>
                    <input type="email" value={email} placeholder="Enter your email" className={styles.inp} onChange={handleEmail} required/>
                    {/* <label className={styles.lbl}>Username:</label>
                    <input type="text" value={username} placeholder="Enter your username" className={styles.inp} onChange={handleUsername} required/> */}
                    <label className={styles.lbl}>Password:</label>
                    <input type="password" value={password} placeholder="Enter your password" className={styles.inp} onChange={handlePassword} required/>
                    <button type="submit" className={styles.loginBtn}>
                        Login
                    </button>
                </form>
                <Link to="/register" className={styles.linkText}>Forgot password?</Link>
                <Link to="/register" className={styles.linkText}>Create new account</Link>
            </div>
        </>
    );

}

export default LoginPage


            // <div className={styles.container}>
            // <h1 className={styles.welcome}>Login Page</h1>
            // <input type="text" placeholder='Enter username' className={styles.inp}/>
            // <input type="password" placeholder="Enter password" className={styles.inp}/>
            // <Link to="/home">
            //     <button className={styles.loginBtn}>Login</button>
            // </Link>
            // <Link to="/register">
            //     <button className={styles.forgetBtn}>Forgot Password</button>
            // </Link>

            // <Link to="/register">
            //     <button className={styles.createAccBtn}>Create new account</button>
            // </Link>
            // </div>