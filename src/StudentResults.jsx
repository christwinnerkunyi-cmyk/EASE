
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import {
  faEllipsisVertical,
  faChalkboardUser,
  faWallet,
  faUserGraduate
} from "@fortawesome/free-solid-svg-icons";

import "./StudentResults.css";

function StudentResults({ students }) {

  return (
    <div className="student-result-container">

      {/* Left panel: Star Students */}
      <div className="star-students">

        <h2>Star Students</h2>

        <table className="students-table">

          <thead>
            <tr>
              <th></th>
              <th>Name</th>
              <th>ID</th>
              <th>Marks</th>
              <th>Percentage</th>
              <th>Year</th>
              <th>
                <FontAwesomeIcon icon={faEllipsisVertical} />
              </th>
            </tr>
          </thead>

          <tbody>

            {students.map((student) => (
              <tr key={student.id}>

                <td>
                  <input type="checkbox" />
                </td>

                <td className="student-name">
                  <img
                    src={student.avatar}
                    alt={student.name}
                  />
                  <span>{student.name}</span>
                </td>

                <td>{student.id}</td>

                <td>{student.Marks}</td>

                <td>{student.percent}</td>

                <td>{student.year}</td>

                <td>
                  <FontAwesomeIcon icon={faEllipsisVertical} />
                </td>

              </tr>
            ))}

          </tbody>

        </table>

      </div>


      {/* Right panel: All Exam Results */}
      <div className="exam-results">

        <span className="exam-results-header">

          <h3>All Exam Results</h3>

          <FontAwesomeIcon icon={faEllipsisVertical} />

        </span>


        {/* New Teacher */}
        <div className="new-teacher">

          <FontAwesomeIcon icon={faChalkboardUser} />

          <span className="text">
            <h4>New Teacher</h4>
            <p>Lorem ipsum dolor sit amet.</p>
          </span>

          <p>Just now</p>

        </div>


        {/* Fees Structure */}
        <div className="Fees">

          <FontAwesomeIcon icon={faWallet} />

          <span className="text">
            <h4>Fees Structure</h4>
            <p>Lorem ipsum dolor sit amet.</p>
          </span>

          <p>Today</p>

        </div>


        {/* New Student */}
        <div className="new-course">

          <FontAwesomeIcon icon={faUserGraduate} />

          <span className="text">
            <h4>New Student</h4>
            <p>Lorem ipsum dolor sit amet.</p>
          </span>

          <p>24 Sep 2023</p>

        </div>

      </div>

    </div>
  );
}

export default StudentResults;
