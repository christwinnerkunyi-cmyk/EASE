import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEllipsisVertical } from "@fortawesome/free-solid-svg-icons";

import "./StudentResult.css"

function StudentResults(){

  return(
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
        <h3>All Exam Results</h3>

      </div>

    </div>
  );
}


export  default StudentResults;