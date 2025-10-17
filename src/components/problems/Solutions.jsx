import React from "react";

const Solutions = ({ problemId }) => {
  return (
    <div>
      <h2>Solutions for Problem {problemId}</h2>
      <p>Here’s an example solution in JavaScript:</p>
      <pre>
{`function twoSum(nums, target) {
  const map = new Map();
  for (let i = 0; i < nums.length; i++) {
    let complement = target - nums[i];
    if (map.has(complement)) {
      return [map.get(complement), i];
    }
    map.set(nums[i], i);
  }
}`}
      </pre>
    </div>
  );
};

export default Solutions;
