import './001LandingPage.css'
import { Link } from 'react-router-dom'

function LandingPage(){


    return(
        <>
                <h1 id="Welcome">Welcome</h1>
                <div id="description">Lorem ipsum dolor sit amet consectetur, adipisicing elit. Quo vel consequuntur nostrum repellat, ea non praesentium, natus ab delectus odio quod officiis, atque ad in fugiat beatae architecto? Quas, velit?</div>
                <Link to="/login">
                    <button id="CTA">Get Started</button>
                </Link>
          
        </>
    );
}

export default LandingPage