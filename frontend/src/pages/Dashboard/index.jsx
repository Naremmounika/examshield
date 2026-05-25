import { useEffect, useState } from "react";

import API from "../../services/api";
import Navbar from "../../components/Navbar";

import ExamCard from "../../components/ExamCard";

import "./index.css";

function Dashboard() {

  const [exams, setExams] = useState([]);

  useEffect(() => {

    const fetchExams = async () => {

      try {

        const response = await API.get(
          "/exams"
        );

        setExams(response.data);

      } catch (error) {

        console.log(error);

      }

    };

    fetchExams();

  }, []);

  return (

    <div className="dashboard-container">

      <Navbar />

      <h1>Dashboard</h1>

      <div className="exam-list">

        {
          exams.map((exam) => (

            <ExamCard
              key={exam.id}
              exam={exam}
            />

          ))
        }

      </div>

    </div>

  );

}

export default Dashboard;