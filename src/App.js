import quizData from "./data/quizData";
import Categories from "./Components/Categories";
import { useState } from "react";
import Quizpage from "./Components/Quizpage";
import Results from "./Components/Results"
import "./App.scss";

const App = () => {
  const [category, setCategory] = useState("");
  const [filterQuiz, setFilterQuiz] = useState([]);
  const [finished, setFinished] = useState(false);
  const [score,setScore] = useState(0);
  const onSelectCategory = (select) => {
    setCategory(select);

    const quizArr = quizData.quizzes.filter((data) => {
      return data.category === select;
    });
    setFilterQuiz(quizArr);
  }
  const handleFinish = (score) => {
    setFinished(true);
    setScore(score);
  }
  const handleRestart = () => {
    setCategory('');
    setFinished(false);
  }
  return (
    <div className="app">
      {!category && !finished &&
        <Categories categories={quizData.categories} onSelect={onSelectCategory} />
      }
      {
        category && !finished && <Quizpage quiz={filterQuiz} onFinished={handleFinish} />
      }
      {
      finished && (<Results onRestart={handleRestart} appScore={score}/>)
      }
    </div>
  );
};

export default App;
