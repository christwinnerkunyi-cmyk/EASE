
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faUserGraduate,
  faChalkboardUser,
  faUsers,
  faWallet
} from "@fortawesome/free-solid-svg-icons";

import "./Dashboard.css";

import Charts from "./Charts.jsx";
import StudentResults from "./StudentResults.jsx";

const students = [
  {
    id: "PRE123",
    name: "John Miller",
    Marks: 1285,
    percent: "98%",
    year: 2014,
    avatar: "/download (2).jpg"

  },
  {
    id: "PRE124",
    name: "Jimmy ",
    Marks: 1265,
    percent: "95%",
    year: 2014,
    avatar: "/download (6).jpg"
  },
  {
    id: "PRE125",
    name: "joy Bright",
    Marks: 1475,
    percent: "96%",
    year: 2014,
    avatar: "/download (5).jpg"
  },
  {
    id: "PRE152",
    name: "Bradly Ham",
    Marks: 1205,
    percent: "983%",
    year: 2014,
    avatar: "/download (1).jpg"
  },
  {
    id: "PRE323",
    name: "Miller Cather",
    Marks: 1185,
    percent: "90%",
    year: 2014,
    avatar: "/Young black Excellence.jpg"
  },
  {
    id: "PRE193",
    name: "Emilia Jones",
    Marks: 1500,
    percent: "99%",
    year: 2014,
    avatar: "/download (5).jpg"
  },
];


function Dashboard() {

  // Information for all four dashboard cards
  const dashboardCards = [
    {
      title: "Students",
      number: "15.00k",
      icon: faUserGraduate,
      background: "#F1E7FF",
      iconColor: "#A76FF3",
      shadowColor: "#E5F8EF"
    },
    {
      title: "Teachers",
      number: "8.50K",
      icon: faChalkboardUser,
      background: "#E5F5FF",
      iconColor: "#6FC7FF",
      shadowColor: "#FFF0E5"
    },
    {
      title: "Parents",
      number: "950K",
      icon: faUsers,
      background: "#FFF0E5",
      iconColor: "#F39C12",
      shadowColor: "#E5F5FF"
    },
    {
      title: "Earnings",
      number: "2.5$",
      icon: faWallet,
      background: "#E5F8EF",
      iconColor: "#27AE60",
      shadowColor: "#F1E7FF"
    }
  ];

  return (
    <>
      <div className="dashboard-container">

        <h3>Admin Dashboard</h3>

        <div className="cards-holder">

          {dashboardCards.map((card) => (
            <div
              className="stat-card"
              key={card.title}
              style={{
                backgroundColor: card.background,
                "--card-shadow": card.shadowColor
              }}
            >

              <div className="left-side">
                <p className="text">{card.title}</p>
                <p className="number">{card.number}</p>
              </div>

              <div
                className="right-side"
                style={{ color: card.iconColor }}
              >
                <FontAwesomeIcon icon={card.icon} />
              </div>

            </div>
          ))}

        </div>


      </div>
      <Charts />

      {/* {students section} */}


      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>ID</th>
            <th>Marks</th>
            <th>Percentage</th>
            <th>Year</th>

            <th> <FontAwesomeIcon icon={faEllipsisVertical} /></th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) =>
           (
            <StudentResults 
            key={students.id}
            student={student}
            />
           ))}

        </tbody>

      </table>
    </>
  );
}

export default Dashboard;
