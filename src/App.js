import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Welcome from './components/Welcome/Welcome'
import Navbar from './components/Welcome/Navbar'
import Board from './components/Board/Board';
import Login from './components/Auth/Login'
import Register from './components/Auth/Register'
import PageTransition from './components/shared/PageTransition';
import Settings from './components/User/Settings/Settings';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/shared/PrivateRoute';
import Dashboard from './components/Board/Dashboard';

function AnimatedRoutes() {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageTransition><Welcome /></PageTransition>} />
            <Route path="/board" element={<PageTransition><Board /></PageTransition>} />
            <Route path="/login" element={<PageTransition><Login /></PageTransition>} />
            <Route path="/register" element={<PageTransition><Register /></PageTransition>} />
            <Route 
                path="/settings"
                element={
                    <PrivateRoute>
                        <PageTransition><Settings /></PageTransition>
                    </PrivateRoute>
                } 
            />
            <Route 
                path="/dashboard" 
                element={
                    <PrivateRoute>
                        <PageTransition><Dashboard /></PageTransition>
                    </PrivateRoute>
                }
            />
            </Routes>
        </AnimatePresence>
    );
}

function App() {
    return (
    <Router>
        <AuthProvider>
        <div className="App">
            <Navbar />
            <AnimatedRoutes />
        </div>
        </AuthProvider>
    </Router>
    );
}

export default App;
