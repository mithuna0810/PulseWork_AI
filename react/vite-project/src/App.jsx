
import { useState } from "react";

function App()
{
  let [student, setstudent] = useState("mithuna");
  let [age, setaage] = useState(18);

  function Change()
  {
    setstudent("madhu");
    setaage(20);
  }

  return(
    <>
      <h1>{student}</h1>
      <h1>{age}</h1>

      <button onClick={Change}>Change Name</button>
    </>
  );
}

export default App;
