import GuardianDetails from "@/pages/GuardianDetails";
import NomineeDetails from "@/pages/NomineeDetails";
import { Route, Routes } from "react-router-dom";
import AccountHolder from "../pages/AccountHolder";
import Dashboard from "../pages/Dashboard";
import IntroducedBy from "../pages/IntroducedBy";
import JointHolder from "../pages/JointHolder";
import OperatorsDetails from "../pages/OperatorDetails";
// other pages...

const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<Dashboard />} />
    <Route path="/account-holder" element={<AccountHolder />} />
    <Route path="/nominee-details" element={<NomineeDetails />} />
    <Route path="/joint-holder-details" element={<JointHolder />} />
    <Route path="/introduced-by" element={<IntroducedBy />} />
    <Route path="/guardians-details" element={<GuardianDetails />} />
    <Route path="/operators-details" element={<OperatorsDetails />} />
    {/* add other routes */}
  </Routes>
);
export default AppRoutes;
