
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from "recharts";

import "./Charts.css";

function Charts() {

  // Data for the examination bar chart
  const examData = [
    { month: "Jan", teachers: 80, students: 65 },
    { month: "Feb", teachers: 95, students: 75 },
    { month: "Mar", teachers: 70, students: 85 },
    { month: "Apr", teachers: 100, students: 90 },
    { month: "May", teachers: 85, students: 70 },
    { month: "Jun", teachers: 110, students: 95 },
    { month: "Jul", teachers: 90, students: 80 },
    { month: "Aug", teachers: 75, students: 100 },
    { month: "Sep", teachers: 105, students: 85 },
    { month: "Oct", teachers: 95, students: 110 },
    { month: "Nov", teachers: 115, students: 90 },
    { month: "Dec", teachers: 100, students: 105 }
  ];

  // Student numbers
  const totalStudents = 15000;
  const maleStudents = 8500;
  const femaleStudents = 6500;

  // Calculate student percentages
  const malePercentage = (maleStudents / totalStudents) * 100;
  const femalePercentage = (femaleStudents / totalStudents) * 100;

  // Outer purple ring data
  const maleData = [
    { value: malePercentage },
    { value: 100 - malePercentage }
  ];

  // Inner orange ring data
  const femaleData = [
    { value: femalePercentage },
    { value: 100 - femalePercentage }
  ];

  return (
    <div className="charts-container">

      {/* First container: All Exam Result */}
      <div className="exam-result">

        <div className="chart-header">
          <div>
            <h3>All Exam Result</h3>
            <p>Students & Teacher</p>
          </div>

          <div className="chart-legend">
            <span className="teacher-legend">● Teacher</span>
            <span className="student-legend-color">● Student</span>
          </div>
        </div>

        {/* Examination bar chart */}
        <div className="bar-chart">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={examData}
              margin={{
                top: 20,
                right: 10,
                left: 0,
                bottom: 5
              }}
              barGap={4}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#EEEEEE"
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                domain={[0, 120]}
                ticks={[0, 20, 40, 60, 80, 100, 120]}
                interval={0}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip />

              <Bar
                dataKey="teachers"
                fill="#6717C4"
                name="Teachers"
                radius={[5, 5, 0, 0]}
                barSize={6}
              />

              <Bar
                dataKey="students"
                fill="#FE801B"
                name="Students"
                radius={[5, 5, 0, 0]}
                barSize={6}
              />

            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>


      {/* Second container: Students */}
      <div className="students-overview">

        <div className="chart-header">
          <h3>Students</h3>
          <button className="chart-menu">⋮</button>
        </div>


        {/* Shared container for both circular charts */}
        <div className="student-chart">

          {/* Outer purple ring */}
          <div className="outer-ring">

            <div className="outer-ring-track"></div>

            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={maleData}
                  dataKey="value"
                  cx="50%"
                  cy="50%"
                  innerRadius="76%"
                  outerRadius="100%"
                  startAngle={90}
                  endAngle={-270}
                  cornerRadius={50}
                  stroke="none"
                  isAnimationActive={false}
                >
                  <Cell fill="#6717C4" />
                  <Cell fill="transparent" />
                </Pie>
              </PieChart>
            </ResponsiveContainer>

          </div>


          {/* White wrapper separating the two rings */}
          <div className="inner-ring-wrapper">

            {/* Inner orange ring */}
            <div className="inner-ring">

              <div className="inner-ring-track"></div>

              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={femaleData}
                    dataKey="value"
                    cx="50%"
                    cy="50%"
                    innerRadius="75%"
                    outerRadius="100%"
                    startAngle={90}
                    endAngle={-270}
                    cornerRadius={8}
                    stroke="none"
                    isAnimationActive={false}
                  >
                    <Cell fill="#FE801B" />
                    <Cell fill="transparent" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>

            </div>

          </div>


          {/* Total students in the centre */}
          <div className="student-total">
            <span>Total</span>
            <strong>15,000</strong>
          </div>

        </div>


        {/* Students legend */}
        <div className="student-legend">
          <span>● Male</span>
          <span>● Female</span>
        </div>

      </div>

    </div>
  );
}

export default Charts;
