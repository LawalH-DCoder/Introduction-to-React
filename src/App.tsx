import "./App.css";
import Card from "./component/Card";

const cardsProperties = [
  {
    name: "Black box",
    color: "white",
  },
  {
    name: "Purple text",
    color: "purple",
  },
  {
    name: "Green text",
    color: "green",
  },
  {
    name: "Blue text",
    color: "blue",
  },
  {
    name: "Brown text",
    color: "brown",
  },
];

function App() {
  return (
    <div className="cards">
      {cardsProperties.map((card, index) => {
        const { name, color } = card;
        return <Card name={name} color={color} key={index} />;
      })}
    </div>
  );
}

export default App;
