import React, { useState } from "react";
import { GoClock } from "react-icons/go";

const Navbar = (props) => {
  const { answers, questions } = props;
  const [score, setScore] = useState();
  const [showModal, setShowModal] = useState(false);
  const [showScore, setShowScore] = useState(false);

  const calculateScore = () => {
    let s = 0;
    for (const question of questions) {
      if (
        answers[question.id] &&
        answers[question.id] === question.correctAnswer
      ) {
        s += 1;
      }
    }
    return s;
  };

  const handleSubmit = () => {
    setScore(calculateScore());
    setShowModal(true);
    setShowScore(false);
  };

  const handleYes = () => {
    setShowScore(true);
  };

  const handleNo = () => {
    setShowModal(false);
    setShowScore(false);
  };

  return (
    <>
      <div className="bg-blue-500 w-full h-10"></div>
      <nav className="bg-blue-50 flex justify-between items-center px-4 md:px-20 py-4 md:py-6">
        <h1 className="font-bold text-xl md:text-3xl">Prime Numbers</h1>
        <div className="hidden md:flex items-center">
          <GoClock className="text-blue-500 text-4xl" strokeWidth={1.5} />
          <h1 className="font-bold text-3xl ml-3">14:35</h1>
        </div>
        <button
          onClick={handleSubmit}
          className="bg-blue-500 font-medium text-md md:text-xl text-white px-6 py-2 rounded-lg cursor-pointer"
        >
          Submit
        </button>
      </nav>
      <div className="flex md:hidden justify-center items-center mt-5">
        <GoClock className="text-blue-500 text-2xl" strokeWidth={1.5} />
        <h1 className="font-bold text-xl ml-2">14:35</h1>
      </div>

      {/* Modal Dialog */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 bg-opacity-40 flex items-center justify-center"
          style={{ backdropFilter: "blur(8px)" }}
        >
          <div className="bg-white rounded-lg shadow-lg p-6 min-w-[300px] text-center">
            {!showScore ? (
              <>
                <h2 className="text-lg font-semibold mb-6">
                  Do you want to see submit?
                </h2>
                <div className="flex justify-center gap-6">
                  <button
                    onClick={handleYes}
                    className="bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600 cursor-pointer"
                  >
                    Yes
                  </button>
                  <button
                    onClick={handleNo}
                    className="bg-gray-200 text-gray-800 px-5 py-2 rounded hover:bg-gray-300 cursor-pointer"
                  >
                    No
                  </button>
                </div>
              </>
            ) : (
              <>
                <h2 className="text-lg font-semibold mb-4">Your Score</h2>
                <p className="text-2xl font-bold mb-6 text-green-600">
                  {score} / {questions.length}
                </p>
                <button
                  onClick={handleNo}
                  className="bg-blue-500 text-white px-5 py-2 rounded hover:bg-blue-600 cursor-pointer"
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
