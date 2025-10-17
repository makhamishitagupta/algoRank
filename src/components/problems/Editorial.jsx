import React from "react";

const Editorial = ({ problemId }) => {
  return (
    <div>
      <h2>Editorial for Problem {problemId}</h2>
      <p>
        To solve this problem, we can use a hash map to store numbers we have already seen.
        While iterating, check if <code>target - current</code> exists in the map.
      </p>

      <h3>Approach:</h3>
      <ol>
        <li>Initialize a hash map.</li>
        <li>Iterate over the array.</li>
        <li>If <code>target - nums[i]</code> exists in the map → return indices.</li>
        <li>Else store <code>nums[i]</code> in the map.</li>
      </ol>

      <pre>
{`Time Complexity: O(n)
Space Complexity: O(n)`}
      </pre>
    </div>
  );
};

export default Editorial;
