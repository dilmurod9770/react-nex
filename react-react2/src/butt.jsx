import "./button.css";
function Button(props) {
  const { variant, children, size } = props;
return(
    <button className={`${variant} ${size}`}>{props.children}</button>
)

}

export default Button; 