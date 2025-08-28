import React, { useState } from "react";
import { CiGrid41 } from "react-icons/ci";

import questions from "../MockData/questions";
import Question from "./Question";
import Navbar from "./Navbar";

const statusIndicator = [
  {
    id: 1,
    name: "Answered",
    bgColor: "bg-green-500",
  },
  {
    id: 2,
    name: "Not Answered",
    bgColor: "bg-red-500",
  },
  {
    id: 3,
    name: "Mark for Review",
    bgColor: "bg-orange-500",
  },
  {
    id: 4,
    name: "Answered and Marked",
    bgColor: "bg-blue-500",
  },
];

const gridIndicator = {
  Answered: { bg: "bg-green-500", color: "text-white", hover: "Answered" },
  "Not Answered": {
    bg: "bg-red-500",
    color: "text-white",
    hover: "Not Answered",
  },
  "Mark for Review": {
    bg: "bg-orange-500",
    color: "text-white",
    hover: "Mark for Review",
  },
  "Answered and Marked": {
    bg: "bg-blue-500",
    color: "text-white",
    hover: "Answered and Marked",
  },
  default: { bg: "bg-white", color: "text-black", hover: "Not Visited" },
};

const Home = () => {
  const [currentQuestion, setCurrentQuestion] = useState(1);
  const [questionStatus, setQuestionStatus] = useState({});
  const [showGrid, setShowGrid] = useState(false);
  const [answers, setAnswers] = useState({});

  const present = questions[currentQuestion - 1];
  console.log(questionStatus);

  const changeQuestion = (direction) => {
    setCurrentQuestion((prev) => {
      let next = prev;
      if (direction === "prev" && prev > 1) next = prev - 1;
      if (direction === "next" && prev < questions.length) next = prev + 1;

      const currentId = questions[prev - 1].id;
      if (
        (!answers[currentId] && !questionStatus[currentId]) ||
        questionStatus[currentId] === "Not Answered"
      ) {
        setQuestionStatus((prevStatus) => ({
          ...prevStatus,
          [currentId]: "Not Answered",
        }));
        console.log(currentId);
      }

      return next;
    });
  };

  const onChangeSelectedAnswer = (key) => {
    setAnswers((prev) => ({
      ...prev,
      [present.id]: key,
    }));
    setQuestionStatus((prev) => ({
      ...prev,
      [present.id]:
        prev[present.id] === "Mark for Review"
          ? "Answered and Marked"
          : "Answered",
    }));
  };

  const markForReview = () => {
    setQuestionStatus((prev) => ({
      ...prev,
      [present.id]: answers[present.id]
        ? "Answered and Marked"
        : "Mark for Review",
    }));
  };

  console.log(answers);

  return (
    <>
      <Navbar answers={answers} questions={questions} />
      <div className="flex flex-col lg:flex-row gap-10 px-4 md:px-20 py-6">
        {/* Left side section  */}
        <div className="flex flex-col flex-1 justify-between mb-auto">
          <div>
            <div className="flex justify-between items-center">
              <h2 className="text-xl font-semibold text-gray-500">
                Question {currentQuestion} of 20
              </h2>
              <div className="absolute right-0 px-4 md:px-20 cursor-pointer">
                <CiGrid41 onClick={() => setShowGrid(!showGrid)} size={25} />
              </div>
            </div>

            <p className="text-xl font-medium text-green-600 mt-4">1 Mark</p>
            <div>
              <Question
                questionDetails={present}
                selected={answers[present.id]}
                setSelected={onChangeSelectedAnswer}
              />
            </div>
          </div>

          {/* className="absolute bottom-0 w-full flex justify-between left-0 px-4 md:px-20 py-8" */}
          <div className="mt-4 flex justify-between items-center">
            <div className="flex items-center gap-4">
              <button
                onClick={() => changeQuestion("prev")}
                disabled={currentQuestion === 1}
                className={`text-md md:text-xl font-medium border-2 border-gray-200 px-2 md:px-4 py-3 rounded-lg ${
                  currentQuestion !== 1 ? "cursor-pointer" : ""
                }`}
              >
                Previous
              </button>
              <button
                onClick={markForReview}
                className="text-md md:text-xl font-medium border-2 border-gray-200 bg-gray-100 px-2 md:px-4 py-3 rounded-lg cursor-pointer"
              >
                Mark for Review
              </button>
            </div>
            <button
              onClick={() => changeQuestion("next")}
              disabled={currentQuestion === questions.length}
              className={`text-md md:text-xl font-medium bg-blue-500 text-white px-4 md:px-6 py-3 rounded-lg ${
                currentQuestion !== questions.length ? "cursor-pointer" : ""
              }`}
            >
              Next
            </button>
          </div>
        </div>

        {/* Right side Questions grid */}

        {showGrid && (
          <div className="flex flex-col">
            {/* Top Section */}
            <div className="flex flex-col gap-4">
              {statusIndicator.map((eachIndicator) => (
                <div key={eachIndicator.id} className="flex items-center">
                  <span
                    className={`h-6 w-6 ${eachIndicator.bgColor} rounded-sm`}
                  ></span>
                  <p className="text-lg md:text-xl font-medium ml-3">
                    {eachIndicator.name}
                  </p>
                </div>
              ))}
            </div>

            {/* Bottom Section */}
            <div className="grid grid-cols-5 mt-10 gap-6">
              {questions.map((eachQuestion) => {
                const gridStatus = questionStatus[eachQuestion.id] || "default";
                const indicator =
                  gridIndicator[gridStatus] || gridIndicator["default"];
                return (
                  <button
                    key={eachQuestion.id}
                    title={indicator.hover}
                    onClick={() => setCurrentQuestion(eachQuestion.id)}
                    className={`h-12 w-12 text-xl font-semibold border-2 rounded-lg transition duration-150 ${
                      currentQuestion === eachQuestion.id
                        ? ""
                        : "border-gray-200"
                    } ${indicator.bg} ${indicator.color} cursor-pointer`}
                  >
                    {eachQuestion.id}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Grid toggle Icon */}
      {/* <div className="absolute right-0 top-33 px-4 md:px-20 py-6 cursor-pointer">
        <CiGrid41 onClick={() => setShowGrid(!showGrid)} size={30} />
      </div> */}
    </>
  );
};

export default Home;
