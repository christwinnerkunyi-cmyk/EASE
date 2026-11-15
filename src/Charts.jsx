import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import "./Charts.css";

function Charts() {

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

  const studentData = [
    { name: "Male", value: 8500 },
    { name: "Female", value: 6500 }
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
            <span>● Teacher</span>
            <span>● Student</span>
          </div>
        </div>

        {/* Bar chart will go here */}


        <div className="bar-chart">
          <ResponsiveContainer width="100%" height={300}>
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
              />

              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
              />

              <YAxis
                domain={[0, 120]}
                ticks={[0, 20, 40, 60, 80, 100, 120]}
                axisLine={false}
                tickLine={false}
              />

              <Tooltip />

              <Bar
                dataKey="teachers"
                fill="#A76FF3"
                name="Teachers"
                radius={[5, 5, 0, 0]}
              />

              <Bar
                dataKey="students"
                fill="#F39C12"
                name="Students"
                radius={[5, 5, 0, 0]}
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

        {/* Circular chart will go here */}



        <div className="student-legend">
          <span>● Male</span>
          <span>● Female</span>
        </div>

      </div>

    </div>
  );
}

export default Charts;
