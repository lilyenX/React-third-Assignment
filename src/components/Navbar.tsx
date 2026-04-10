import DashboardIcon from "./DashboardIcon"
import LogOutIcon from "./LogOutIcon"
import classes from './Navbar.module.css'
import { useAppContext } from "../context/AppContext"
const Navbar = () => {
  const {user,onLogOut}=useAppContext()
  return (
    <nav className={classes.nav}>
      <div className={classes.logoSection}>
        <DashboardIcon/>
        <span className={classes.logoText}>Personal Dashboard</span>
      </div>

      <div className={classes.authSection}>
        {
          user ? (
            <div className={classes.loggedIn}>
              <div className={classes.userInfo}>
                <span className={classes.welcomeText}>Welcome back!</span>
                <span className={classes.userName}>{user.name}</span>
              </div>
              <button 
              onClick={()=>onLogOut()}
              className={classes.logOutBtn}>
                <LogOutIcon/> Logout
              </button>
            </div>
          ):
          (
            <span className={classes.loginPrompt}>Please log in to access your dashboard</span>
          )
        }
      </div>
    </nav>
  )
}

export default Navbar
