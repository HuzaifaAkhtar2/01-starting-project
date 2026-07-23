import AtomImage from "../assets/react-core-concepts.png";
const reactDescriptions = ["Fundamental", "Crucial", "Core"];
function genRandomInt(max) {
  return Math.floor(Math.random() * (max + 1));
}

const randomInt = genRandomInt(2);
export const adjective = reactDescriptions[randomInt];

export default function Header() {
  return (
    <header>
      <img src={AtomImage} alt="Stylized atom" />
      <h1>React Essentials</h1>
      <p>
        {adjective} React concepts you will need for almost any app you are
        going to build!
      </p>
    </header>
  );
}
