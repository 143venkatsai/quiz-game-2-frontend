import React from "react";

const Question = (props) => {
  const { questionDetails, selected, setSelected } = props;
  const { question, options, category } = questionDetails;

  return (
    <>
      <div className="flex flex-col mt-4 mb-10">
        <h1 className="text-xl md:text-3xl font-bold leading-normal">
          {question}
        </h1>
        <div className={`mt-10 grid sm:grid-cols-1 md:grid-cols-2 gap-4`}>
          {options.map((eachOption) => (
            <label
              key={eachOption.key}
              className={`flex items-center border-2 border-gray-200 px-6 py-4 rounded-lg cursor-pointer ${
                selected === eachOption.key ? "bg-blue-50" : ""
              }`}
            >
              <input
                type="radio"
                name={category}
                checked={selected === eachOption.key}
                onChange={() => setSelected(eachOption.key)}
                className="h-5 w-5 accent-blue-500"
              />
              <span className="ml-4 text-xl md:text-2xl">
                {eachOption.value}
              </span>
            </label>
          ))}
        </div>
      </div>
    </>
  );
};

export default Question;
