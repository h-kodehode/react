import style from "./MainComponent.module.css";

export function MainComponent() {
  console.log(style);
  return <div className={style.MainComponent}> This is the main content</div>;
}
