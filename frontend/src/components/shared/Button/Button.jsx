import './Button.css';

export default function Button({
    label, variant, buttonClick, disabled
    })
  {
    return(
     <button
      type="button"
      className={`btn btn-${variant}`}
      onClick={buttonClick}
      disabled={disabled || false}
     >
      <span>{label}</span>
    </button>
    )
}