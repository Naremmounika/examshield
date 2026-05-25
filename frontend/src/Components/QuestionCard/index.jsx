import "./index.css";

function QuestionCard(props) {

  const {
    question,
    selectedAnswer,
    handleAnswerChange,
  } = props;

  return (

    <div className="question-card">

      <h3>
        {question.question}
      </h3>

      <div className="options">

        <label>

          <input
            type="radio"
            name={question.id}
            checked={
              selectedAnswer ===
              question.option1
            }
            onChange={() =>
              handleAnswerChange(
                question.id,
                question.option1
              )
            }
          />

          {question.option1}

        </label>

        <label>

          <input
            type="radio"
            name={question.id}
            checked={
              selectedAnswer ===
              question.option2
            }
            onChange={() =>
              handleAnswerChange(
                question.id,
                question.option2
              )
            }
          />

          {question.option2}

        </label>

        <label>

          <input
            type="radio"
            name={question.id}
            checked={
              selectedAnswer ===
              question.option3
            }
            onChange={() =>
              handleAnswerChange(
                question.id,
                question.option3
              )
            }
          />

          {question.option3}

        </label>

        <label>

          <input
            type="radio"
            name={question.id}
            checked={
              selectedAnswer ===
              question.option4
            }
            onChange={() =>
              handleAnswerChange(
                question.id,
                question.option4
              )
            }
          />

          {question.option4}

        </label>

      </div>

    </div>

  );

}

export default QuestionCard;