import React, { useState } from "react";
import { useParams } from "react-router-dom";
import "./ProblemPage.css";

const ProblemPage = () => {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState("problem");

  // For solutions tab
  const [code, setCode] = useState(`function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    let complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
}`);
  const [output, setOutput] = useState("");

  const handleRun = () => {
    try {
      // Example test case (like LeetCode does)
      const nums = [2, 7, 11, 15];
      const target = 9;

      // eslint-disable-next-line no-new-func
      const func = new Function("nums", "target", code + "; return twoSum(nums, target);");

      const result = func(nums, target);
      setOutput(`Input: nums = [2,7,11,15], target = 9\nOutput: ${JSON.stringify(result)}`);
    } catch (err) {
      setOutput("Error: " + err.message);
    }
  };

  return (
    <div className="problem-page">
      {/* Sidebar */}
      <aside className="sidebar">
        <ul>
          <li
            className={activeTab === "problem" ? "active" : ""}
            onClick={() => setActiveTab("problem")}
          >
            Problem
          </li>
          <li
            className={activeTab === "editorial" ? "active" : ""}
            onClick={() => setActiveTab("editorial")}
          >
            Editorial
          </li>
          <li
            className={activeTab === "solutions" ? "active" : ""}
            onClick={() => setActiveTab("solutions")}
          >
            Solutions
          </li>
        </ul>
      </aside>

      {/* Main Content */}
      <main className="content">
        {activeTab === "problem" && (
          <section>
            <h2>Problem {id}: Two Sum</h2>
            <p>
              Given an array of integers, return indices of the two numbers such that they add up to
              a specific target.
            </p>
            <h3>Example:</h3>
            <pre>
{`Input: nums = [2,7,11,15], target = 9
Output: [0,1]`}
            </pre>
          </section>
        )}

        {activeTab === "editorial" && (
          <section>
            <h2>Editorial</h2>
            <p>
              Use a hash map to store seen numbers. For each number, check if target - num exists in
              the map.
            </p>
          </section>
        )}

        {activeTab === "solutions" && (
          <section>
            <h2>Write Your Solution</h2>
            <textarea
              className="code-editor"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            ></textarea>

            <button className="run-btn" onClick={handleRun}>
              Run Code
            </button>

            {output && (
              <div className="output-box">
                <h3>Output:</h3>
                <pre>{output}</pre>
              </div>
            )}
          </section>
        )}
      </main>
    </div>
  );
};

export default ProblemPage;
