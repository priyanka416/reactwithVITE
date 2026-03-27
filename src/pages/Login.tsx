'use client';
import { type SubmitEvent, useEffect, useRef, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
// import { useTitle } from "../../hooks/useTitle";
// import { store } from "@/redux/store";
import {useDispatch} from 'react-redux';

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [message, setMessage] = useState("");
    const navigate = useNavigate();
    // useTitle("Login");
    const dispatch = useDispatch();

    const usernameRef = useRef<HTMLInputElement>(null);

    //useEffect invoked once when the component is mounted.
    useEffect(() => {
        console.log("Login component mounted.");
        usernameRef.current?.focus();
        //callback invoked on unmount
        return () => {
            console.log("Login component unmounted.");
        }
    },[]);



   // console.log("Rendering Login component..");
    async function handleLogin(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if(username && password) {
            //validate the credentials 
            const url = "http://localhost:9000/login";
            try {
            const response = await axios.post(url, {name: username, password});
            console.log("Login successful.", response);
                dispatch({
                    type: "login", payload: {
                        isAuthenticated: true,
                        username,
                        accessToken: response.data.accessToken,
                        refreshToken: response.data.refreshToken
                    }
                })
            setMessage("");
            navigate("/");
            } catch (error) {
                console.log("errorResponse", error);
                setMessage("Login failed. Invalid credentials.");
                dispatch({type: "logout"});
            }
        } else {
            setMessage("Enter the Credentials.");
        }
    }

    return (
        <div>
            <h4>Login</h4>

            { message ? <div className="alert alert-warning" role="alert"> {message} </div> : null }

            <form onSubmit={handleLogin}>
                <div className="form-group">
                    <label htmlFor="username">User Name</label>
                    <input ref={usernameRef} type="text" className="form-control" id="username" placeholder="Enter username" 
                    value={username} 
                    onChange={(e) => setUsername(e.target.value)}
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="password">Password</label>
                    <input type="password" className="form-control" id="password" placeholder="Enter password" 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    />
                </div>
                <br />
                <button className="btn btn-success">Login</button>
            </form>
        </div>
    )
}

function userRef<T>(arg0: null) {
    throw new Error("Function not implemented.");
}
