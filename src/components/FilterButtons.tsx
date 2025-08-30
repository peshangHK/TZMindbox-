
import classes from "./FilterButtons.module.css";

type Props = {
  name: string;
  onclick: React.MouseEventHandler<HTMLButtonElement>;
   isActive: boolean;
}
//style?: React.CSSProperties;
function TextButtons({name, onclick, isActive}: Props) {
  return (
    <button className={`${classes.textBtn} ${isActive ? classes.textBtnActive : ""}`}
     onClick={onclick}>{name}</button>
  );
}

export default TextButtons;