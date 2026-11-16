import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEllipsisVertical,
  faChalkboardUser,
  faWallet,
  faUserGraduate
} from "@fortawesome/free-solid-svg-icons";

import "./StudentResults.css"


function StudentResults() {

  return (
    <div className="student-result-container">
      <div className="star-students">

        <h2>Star Students</h2>
        <tr>
          <input type="checkbox" />

        <img src={student.avatar} alt={student.name} />

        <span>{student.name}</span>

        <span>{student.id}</span>

        <span>{student.Marks}</span>

        <span>{student.percent}</span>

        <span>{student.year}</span>


        </tr>


      </div>

      <div className="exam-results">

        <span>

          <h3>All Exam Results</h3>
          <FontAwesomeIcon icon={faEllipsisVertical} />

        </span>

        <div className="new-teacher">

          <FontAwesomeIcon icon={faChalkboardUser} />

          <span className="text">
            <h4>NewTeacher</h4>
            <p>Lorem ipsum dolor sit amet.</p>
          </span>

          <p>Just now</p>

        </div>

        <div className="Fees">

          <FontAwesomeIcon icon={faWallet} />

          <span className="text">
            <h4>FeesStructure</h4>
            <p>Lorem ipsum dolor sit amet.</p>
          </span>

          <p>Today</p>

        </div>

        <div className="new-course">

          <FontAwesomeIcon icon={faUserGraduate} />

          <span className="text">
            <h4>New Teacher</h4>
            <p>Lorem ipsum dolor sit amet.</p>
          </span>

          <p>24Sep2023</p>

        </div>

      </div>

    </div>
  );
}


export default StudentResults;