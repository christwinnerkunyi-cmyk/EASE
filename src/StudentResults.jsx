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

        <table>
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
            <tr>
              <td>
                <input type="checkbox" />
              </td>
              <td>John Smith</td>
              <td>ST001</td>
              <td>185</td>
              <td>92.5%</td>
              <td>2026</td>
              <td></td>
            </tr>
          </tbody>

        </table>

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