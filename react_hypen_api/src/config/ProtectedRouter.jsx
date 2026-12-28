import { Navigate, useNavigate } from "react-router-dom";

const ProtectedRouter = () => {
     
 const isLoggedIn=true;
 if(!isLoggedIn){
    return Navigate=useNavigate();
 }
}

export default ProtectedRouter