import "./App.css";
import ChildComponent from "./component/ChildComponent";
import PropsTester from "./component/PropsTester";
import { people } from "./data/people";

// console.log(people);

function App() {
  return (
    <>
      {/* ---------------------------- */}
      <PropsTester>
        <h2>Hei</h2>
        <p>på deg</p>
      </PropsTester>

      {/* ---------------------- */}
      {/* {people.map((person, index) => (
        <ChildComponent key={index} {...person} />
      ))} */}
    </>
  );
}

export default App;
