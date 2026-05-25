import { useNavigate }
from "react-router-dom";

import API
from "../../services/api";

import "./index.css";

function ExamCard({ exam }) {

  const navigate =
    useNavigate();

  const startExam =
    async () => {

      try {

        const response =
          await API.post(
            `/exams/${exam.id}/start`
          );

        localStorage.setItem(
          "attempt_id",
          response.data.attempt_id
        );

        navigate(
          `/exam/${exam.id}`
        );

      } catch (error) {

        console.log(error);

      }

  };

  return (

    <div className="exam-card">

      <h2>{exam.title}</h2>

      <p>
        Course:
        {exam.course}
      </p>

      <p>
        Duration:
        {exam.duration} min
      </p>

      <p>
        Status:
        {exam.status}
      </p>

      <button
        onClick={startExam}
      >
        Start Exam
      </button>

    </div>

  );

}

export default ExamCard;