import {useState} from "react";
import {Link} from "react-router-dom";
import "./Login.css";

export default function Login()
{
    const [user,setUser]=useState({
        username:"",
        password:""
    });

    const handleSubmit=(e)=>{
        e.preventDefault();

        if(user.username==="admin" && user.password=="1234"){
            alert("Login Sucessfull");
            localStorage.setItem("isLoggedIn","true");
        }
        else{
            alert("Invalid Credentials");
        }

        
    };

    return (
        <div className="login-page">
            <div className="hospital-name">
                <h1>CureConnect </h1>
                <p>Manage Patients, Doctors and Appointments Efficiently</p>
            </div>
            <div className="login-container">
            <form className="login-form" onSubmit={handleSubmit}>
            <h2>Hospital Login</h2>

            <input type="text" placeholder="Username" value={user.username} onChange={(e) =>
                setUser({...user,username: e.target.value})
            }/>

            <input type="password" placeholder="password" value={user.password} onChange={(e) => 
                setUser({...user,password:e.target.value})
            }/>
            <Link to="/">
            <button type="submit">Login</button>
            </Link>
            </form>
            </div>
        </div>
    )
}