import { v4 as uuidv4 } from "uuid";
import HeroComponent from "./components/HeroComponent/HeroComponent";
import FooterComponent from "./components/FooterComponent/FooterComponent";
import { MainComponent } from "./components/MainComponent/MainComponent";
export default function App() {
  const uniqueId = uuidv4();
  return (
    <>
      <HeroComponent />
      <div>
        <h1>Hello</h1>
        <p>{uniqueId}</p>
      </div>
      <MainComponent />
      <FooterComponent />
    </>
  );
}
