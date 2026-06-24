import { createContext, useState } from "react";

export const routeContext = createContext();

const RouteGuard = ({children}) => {
    const [token, setToken] = useState(localStorage.getItem('token') || '');
    const [role, setRole] = useState(localStorage.getItem('role') || 'user');

    const setData = (data) => {
        setToken(data.token);
        setRole(data.role);
        localStorage.setItem('token', data.token);
        localStorage.setItem('role', data.role);
    }

    return (
        <routeContext.Provider value={{token, role, setData}}>
            {children}
        </routeContext.Provider>
    )
}

export default RouteGuard;