import {
  useEffect,
  useState,
} from "react";

import { useLocation }
from "react-router-dom";

import API from "../../services/api";
import Navbar from "../../components/Navbar";

import "./index.css";

function Results() {
  const location = useLocation();

  const [results, setResults] =
    useState([]);

  useEffect(() => {

    const fetchResults = async () => {

      try {

        const response = await API.get(
          "/results/1"
        );

        setResults(response.data);

      } catch (error) {

        console.log(error);

      }

    };

    fetchResults();

  }, []);

  return (

    <div className="results-container">

      <Navbar />

      <h1>Results</h1>
      {
  location.state?.score !==
  undefined && (

    <div className="score-banner">

      Your Score:
      {
        location.state.score
      }

    </div>

  )
}

      <div className="results-list">

        {
          results.map((result) => (

            <div
              className="result-card"
              key={result.id}
            >

              <h2>{result.title}</h2>

              <p>
                Score: {result.score}
              </p>

              <p>
                Status: {result.status}
              </p>

            </div>

          ))
        }

      </div>

    </div>

  );

}

export default Results;