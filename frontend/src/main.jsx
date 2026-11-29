import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Route, Routes } from 'react-router';
import { MaintenanceProvider } from './context/MaintenanceContext';
import { Shell, Dashboard, NewRequest, Detail } from './App';
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(<React.StrictMode><MaintenanceProvider><BrowserRouter><Shell><Routes><Route path="/" element={<Dashboard/>}/><Route path="/nueva" element={<NewRequest/>}/><Route path="/solicitud/:id" element={<Detail/>}/><Route path="*" element={<Dashboard/>}/></Routes></Shell></BrowserRouter></MaintenanceProvider></React.StrictMode>);
