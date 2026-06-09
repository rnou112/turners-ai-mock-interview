import './Card.css';

export default function Card({title, children})
  {
    return(
     <div className="card">
        <div>
           <h3>{title}</h3>
           {children }
        </div>
    </div>
    )
}