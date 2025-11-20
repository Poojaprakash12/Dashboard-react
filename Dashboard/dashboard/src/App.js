// import logo from './logo.svg';
import './App.css';
import Dashboard from './components/Dasboard'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
// import PrivateRoute from "./components/PrivateRoute";




function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Dashboard />} />
    </Routes>
    </BrowserRouter>
    
    
  );
}

export default App;
