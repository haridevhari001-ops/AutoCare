import { Navigate } from "react-router-dom";

function ProtectedRoute({ children, allowdRoles }) {
    const token = sessionStorage.getItem('token');
    const storedUser = sessionStorage.getItem('user');

    if (!token || !storedUser) {
        return <Navigate to="/login" replace />
    }

    const user = JSON.parse(storedUser);

    if (allowdRoles && !allowdRoles.includes(user.role)) {
        return <Navigate to="/" replace />
    }
    return children;
}
export default ProtectedRoute;