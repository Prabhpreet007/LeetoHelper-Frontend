// import React from 'react';
// import './ProblemPanel.css';

// const ProblemPanel = ({ problem }) => {
//   if (!problem) {
//     return (
//       <div className="problem-panel">
//         <div className="loading">Waiting for problem...</div>
//       </div>
//     );
//   }

//   return (
//     <div className="problem-panel">
//       <h1 className="title">{problem.title}</h1>
      
//       <div className="description">
//         <h3>Description</h3>
//         <p>{problem.description}</p>
//       </div>

//       <div className="constraints">
//         <h3>Constraints</h3>
//         <ul>
//   {problem.constraints?.map((c, i) => {
//     let text;

//     if (typeof c === "string") {
//       text = c;
//     } else if (typeof c === "object" && c !== null) {
//       text = Object.values(c).join(" ");
//     } else {
//       text = String(c);
//     }

//     return <li key={i}>{text}</li>;
//   })}
// </ul>
//       </div>

//       <div className="formats">
//         <div className="input-format">
//           <h3>Input Format</h3>
//           <p>{problem.input_format}</p>
//         </div>
//         <div className="output-format">
//           <h3>Output Format</h3>
//           <p>{problem.output_format}</p>
//         </div>
//       </div>

//       {problem.sampleTestcases && (
//         <div className="samples">
//           <h3>Sample Testcases</h3>
//           {problem.sampleTestcases.map((tc, i) => (
//             <div key={i} className="sample">
//               <div className="input">
//                 <strong>Input:</strong>
//                 <pre>{tc.input}</pre>
//               </div>
//               <div className="output">
//                 <strong>Output:</strong>
//                 <pre>{tc.expected_output}</pre>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };



// export default ProblemPanel;






// import React from 'react';
// import './ProblemPanel.css';

// const ProblemPanel = ({ problem }) => {

//   // 🔥 DEBUG LOGS
//   console.log("Full problem object:", problem);
//   console.log("Constraints:", problem?.constraints);

//   if (!problem) {
//     return (
//       <div className="problem-panel">
//         <div className="loading">Waiting for problem...</div>
//       </div>
//     );
//   }

//   return (
//     <div className="problem-panel">
//       <h1 className="title">{problem.title}</h1>
      
//       <div className="description">
//         <h3>Description</h3>
//         <p>{problem.description}</p>
//       </div>

//       <div className="constraints">
//         <h3>Constraints</h3>
//         <ul>
//           {problem.constraints?.map((c, i) => {
//             let text;

//             if (typeof c === "string") {
//               text = c;
//             } else if (typeof c === "object" && c !== null) {
//               text = Object.values(c).join(" ");
//             } else {
//               text = String(c);
//             }

//             return <li key={i}>{text}</li>;
//           })}
//         </ul>
//       </div>

//       <div className="formats">
//         <div className="input-format">
//           <h3>Input Format</h3>
//           <p>{problem.input_format}</p>
//         </div>
//         <div className="output-format">
//           <h3>Output Format</h3>
//           <p>{problem.output_format}</p>
//         </div>
//       </div>

//       {problem.sampleTestcases && (
//         <div className="samples">
//           <h3>Sample Testcases</h3>
//           {problem.sampleTestcases.map((tc, i) => (
//             <div key={i} className="sample">
//               <div className="input">
//                 <strong>Input:</strong>
//                 <pre>{tc.input}</pre>
//               </div>
//               <div className="output">
//                 <strong>Output:</strong>
//                 <pre>{tc.expected_output}</pre>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProblemPanel;






// import React from 'react';
// import './ProblemPanel.css';

// const ProblemPanel = ({ problem }) => {

//   if (!problem) {
//     return (
//       <div className="problem-panel">
//         <div className="loading">Waiting for problem...</div>
//       </div>
//     );
//   }

//   const formatConstraint = (c) => {
//     if (typeof c === "string") {
//       return c;
//     }

//     if (typeof c === "object" && c !== null) {

//       // Range constraint (e.g. 1 ≤ s.length ≤ 100000)
//       if (c.min !== undefined && c.max !== undefined && c.variable) {
//         return `${c.min} ≤ ${c.variable} ≤ ${c.max}`;
//       }

//       // Allowed values constraint (e.g. s[i] is either '0' or '1'.)
//       if (c.allowed && c.variable) {
//         const values = c.allowed
//           .split(",")
//           .map(v => `'${v.trim()}'`);

//         const formattedValues =
//           values.length === 1
//             ? values[0]
//             : values.length === 2
//             ? `${values[0]} or ${values[1]}`
//             : values.slice(0, -1).join(", ") +
//               `, or ${values[values.length - 1]}`;

//         return `${c.variable} is either ${formattedValues}.`;
//       }

//       // Fallback (convert entire object to readable string)
//       return Object.values(c).join(" ");
//     }

//     return String(c);
//   };

//   return (
//     <div className="problem-panel">
//       <h1 className="title">{problem.title}</h1>
      
//       <div className="description">
//         <h3>Description</h3>
//         <p>{problem.description}</p>
//       </div>

//       <div className="constraints">
//         <h3>Constraints</h3>
//         <ul>
//           {problem.constraints?.map((c, i) => (
//             <li key={i}>{formatConstraint(c)}</li>
//           ))}
//         </ul>
//       </div>

//       <div className="formats">
//         <div className="input-format">
//           <h3>Input Format</h3>
//           <p>{problem.input_format}</p>
//         </div>
//         <div className="output-format">
//           <h3>Output Format</h3>
//           <p>{problem.output_format}</p>
//         </div>
//       </div>

//       {problem.sampleTestcases && (
//         <div className="samples">
//           <h3>Sample Testcases</h3>
//           {problem.sampleTestcases.map((tc, i) => (
//             <div key={i} className="sample">
//               <div className="input">
//                 <strong>Input:</strong>
//                 <pre>{tc.input}</pre>
//               </div>
//               <div className="output">
//                 <strong>Output:</strong>
//                 <pre>{tc.expected_output}</pre>
//               </div>
//             </div>
//           ))}
//         </div>
//       )}
//     </div>
//   );
// };

// export default ProblemPanel;



















import React from 'react';
import './ProblemPanel.css';

const ProblemPanel = ({ problem }) => {

  if (!problem) {
    return (
      <div className="problem-panel">
        <div className="loading">Waiting for problem...</div>
      </div>
    );
  }

  return (
    <div className="problem-panel">
      <h1 className="title">{problem.title}</h1>
      
      <div className="description">
        <h3>Description</h3>
        <p>{problem.description}</p>
      </div>

      <div className="constraints">
        <h3>Constraints</h3>
        <ul>
          {problem.constraints?.map((constraint, i) => (
            <li key={i}>{constraint}</li>
          ))}
        </ul>
      </div>

      <div className="formats">
        <div className="input-format">
          <h3>Input Format</h3>
          <p>{problem.input_format}</p>
        </div>
        <div className="output-format">
          <h3>Output Format</h3>
          <p>{problem.output_format}</p>
        </div>
      </div>

      {problem.sampleTestcases && (
        <div className="samples">
          <h3>Sample Testcases</h3>
          {problem.sampleTestcases.map((tc, i) => (
            <div key={i} className="sample">
              <div className="input">
                <strong>Input:</strong>
                <pre>{tc.input}</pre>
              </div>
              <div className="output">
                <strong>Output:</strong>
                <pre>{tc.expected_output}</pre>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProblemPanel;