import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { BrowserRouter, Link, Route, Routes, Navigate } from "react-router-dom";
import EditProfile from './EditProfile';
import ViewProfile from './ViewProfile';
import { useResolvedPath } from "react-router-dom";

const Profile = ({ login }) => {

    const navigate = useNavigate();

    console.log("login -- " + login);

    useEffect(() => {
        if (!login) {
            navigate("/");
        }
    }, [login, navigate]);// whenever these dependencies 
    // are going to change it is going to fire this function

    const url = useResolvedPath("").pathname;

    return (
        <div>
            <h1>
                Profile Page {String(login)}
            </h1>
            <ul className='nav'>
                <li>
                    <Link to="viewprofile">View Profile</Link>
                </li>
                <li>
                    <Link to="editprofile">Edit Profile</Link>
                </li>
            </ul>
        </div>
    )
}

export default Profile