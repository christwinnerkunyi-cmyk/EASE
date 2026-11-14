
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import "./Dashboard.css"

import {
  faUserGraduate,
  faChalkboardUser,
  faUsers,
  faWallet,
 
} from "@fortawesome/free-solid-svg-icons";




function Dashboard() {

  const dashboardCards = [
  {
    title: "Students",
    number: "15.00k",
    icon: faUserGraduate,
    background: "#F1E7FF",
    iconColor: "#A76FF3",
    shadowColor: "#eccab8"
  },
  {
    title: "Teachers",
    number: "850",
    icon: faChalkboardUser,
    background: "#E5F5FF",
    iconColor: "#6FC7FF",
    shadowColor: "#3498DB"
  },
  {
    title: "Parents",
    number: "950",
    icon: faUsers,
    background: "#FFF0E5",
    iconColor: "#F39C12",
    shadowColor: "#F39C12"
  },
  {
    title: "Earnings",
    number: "2.5M",
    icon: faWallet,
    background: "#E5F8EF",
    iconColor: "#27AE60",
    shadowColor: "#27AE60"
  }
];

  return(
<div className="dashboard-container">
  <h3>Admin Dashboard</h3>

  <div className="cards-holder">

    <div className="stat-card">
      <div className="left-side">
      <p className="text">students</p>
      <p className="number">15.00k</p>
      </div>
      <div className="right-side"><FontAwesomeIcon icon={faUserGraduate}/></div>
      
    </div>
  </div>
</div>
  )
}

export default Dashboard;