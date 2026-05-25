import { useEffect, useState } from "react";

import API from "../../services/api";

import Navbar from "../../components/Navbar";

import "./index.css";

function Analytics() {

  const [analytics, setAnalytics] = useState([]);

  useEffect(() => {

    const fetchAnalytics = async () => {

      try {

        const response = await API.get(
          "/exams/dashboard/exams"
        );

        setAnalytics(response.data);

      } catch (error) {

        console.log(error);

      }

    };

    fetchAnalytics();

  }, []);

  return (

    <div className="analytics-container">

      <Navbar />

      <h1>Exam Analytics</h1>

      <div className="analytics-cards">

        {analytics.map((item) => (

          <div
            key={item.id}
            className="analytics-card"
          >

            <h2>{item.title}</h2>

            <p>
              Total Attempts:{" "}
              {item.total_attempts}
            </p>

            <p>
              Average Score:{" "}
              {item.avg_score}
            </p>

            <p>
              Top Score:{" "}
              {item.top_score}
            </p>

          </div>

        ))}

      </div>

    </div>

  );

}

export default Analytics;