import { Routes, Route, Link } from "react-router-dom"
import Signup from "./signup"
import Login from "./login"
import UserDetails from "./details"
const Routing = () => {
    return (
        <>

            <Routes>
                <Route path="/signup" element={<Signup />} />
                <Route path="/" element={<Login />} />
                <Route path="/details" element={<UserDetails />} />
            </Routes>


        </>
    )
}
export default Routing