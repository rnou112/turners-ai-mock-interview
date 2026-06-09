import './Hero.css'

export default function Hero({ letsGoClick }) {
  return (
    <div>
        <h1>Hero</h1>
        <div className="center">
            <input type="button" value="Lets Go" onClick={letsGoClick} />
        </div>
    </div>
  );
}