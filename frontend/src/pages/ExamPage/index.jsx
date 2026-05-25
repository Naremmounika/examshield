import {
  useEffect,
  useState,
} from "react";

import {
  useParams,
  useNavigate,
} from "react-router-dom";

import API from "../../services/api";

import Navbar from "../../components/Navbar";

import Timer from "../../components/Timer";

import QuestionCard from "../../components/QuestionCard";

import "./index.css";

function ExamPage() {

  const [submitted, setSubmitted] = useState(false);

  const { id } =
    useParams();

  const navigate =
    useNavigate();

  const [questions,
    setQuestions] =
      useState([]);

  const [answers,
    setAnswers] =
      useState({});

  useEffect(() => {

    const fetchQuestions =
      async () => {

        try {

          const response =
            await API.get(
              `/exams/${id}/questions`
            );

          setQuestions(
            response.data
          );

        } catch (error) {

          console.log(error);

        }

    };

    fetchQuestions();

  }, [id]);

  const handleAnswerChange =
    (
      questionId,
      selectedOption
    ) => {

      setAnswers({
        ...answers,

        [questionId]:
          selectedOption,
      });

  };

   const handleSubmit = async () => {

  if (submitted) return;

  setSubmitted(true);

  try {

    const response = await API.post(
      `/exams/${id}/submit`,
      {
        attempt_id: localStorage.getItem("attempt_id"),
        answers,
      }
    );

    navigate("/results", {
      state: { score: response.data.score }
    });

  } catch (error) {

    console.log(error);
    alert("Submission Failed");

  }

};

   const handleTimeUp = () => {

  if (submitted) return;

  alert("Time Up! Exam Auto Submitted");

  handleSubmit();

};

  return (

    <div className="exam-container">

      <Navbar />

      <h1>
        Online Exam
      </h1>

      {submitted ? null : (
  <Timer duration={1} onTimeUp={handleTimeUp} />
)}

      {
        questions.map(
          (question) => (

          <QuestionCard
            key={question.id}
            question={question}
            selectedAnswer={
              answers[
                question.id
              ]
            }
            handleAnswerChange={
              handleAnswerChange
            }
          />

        ))
      }

      <button
        className="submit-btn"
        onClick={
          handleSubmit
        }
      >
        Submit Exam
      </button>

    </div>

  );

}

export default ExamPage;