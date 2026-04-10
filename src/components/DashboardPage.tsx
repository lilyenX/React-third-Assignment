import ActivitySection from "./ActivitySection";
import StatsGrid from "./StatsGrid";
import WelcomeHeader from "./WelcomeHeader";
import classes from "./DashboardPage.module.css";
import {  useAppContext } from "../context/AppContext";

const DashboardPage = () => {
    const {user} = useAppContext()
    if(!user) return null
  return (
    <div className={classes.dashboardPage}>
      <WelcomeHeader  />
      <StatsGrid/>
      <ActivitySection />
    </div>
  );
};

export default DashboardPage;
