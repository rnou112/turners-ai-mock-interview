import './Button.css';

export default function Button({
    label, variant, buttonClick
    })
  {
    return(
     <button
      type="button"
      className={`btn btn-${variant}`}
      onClick={buttonClick}
     >
      <span>{label}</span>
    </button>
    )
}