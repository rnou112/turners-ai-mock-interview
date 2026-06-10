import './Textbox.css';

export default function Textbox({
    placeholder, variant, textChange, value, disabled
    })
  {
    return(
     <input
      type="text"
      value={value || ""}
      className={`txt txt-${variant}`}
      placeholder={placeholder}
      onChange={textChange}
      disabled={disabled || false}
     >
    </input>
    )
}