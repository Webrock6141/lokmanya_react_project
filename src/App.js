// src/App.jsx
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import Header from './components/Header/Header';
import Sidebar from './components/Sidebar/Sidebar';
import './index.css';
import AccountCreation from './pages/AccountCreation';
import AuthForm from './pages/AuthForm';
import ChangePassword from './pages/Changepass';
import Dashboard from './pages/Dashboard';
import GuardianDetails from './pages/GuardianDetails';
import IntroducedBy from './pages/IntroducedBy';
import JointHolder from './pages/JointHolder';
import NomineeDetails from './pages/NomineeDetails';
import OperatorsDetails from './pages/OperatorDetails';

function App() {
  return (
    <Router>
      <div className="flex h-screen">
        <Sidebar />
        <div className="flex-1 flex flex-col">
          <Header />
          <main className="p-4 overflow-auto">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/account-creation" element={<AccountCreation />} />
              <Route path="/nominee-details" element={<NomineeDetails />} />
              <Route path="/joint-holder-details" element={<JointHolder />} />
              <Route path="/introduced-by" element={<IntroducedBy />} />
              <Route path="/guardians-details" element={<GuardianDetails />} />
              <Route path="/operators-details" element={<OperatorsDetails />} />
              <Route path="/auth-form" element={<AuthForm />} />
              <Route path="/change-pass" element={<ChangePassword />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
}

export default App;
