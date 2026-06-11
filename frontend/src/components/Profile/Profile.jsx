import './Profile.css'

export default function Profile({user}) {
  return (
    <div id="profile-container">
      <div id="pic-name">
        <div id="pic-container" className='circled-pic'>
          <img src={`/src/assets/${user.ImageFile}`} />  
        </div>
        <h3>{`${user.FirstName} ${user.LastName}`}</h3>
      </div>
        <div className='key-value-box'>
          <div className='key-label'>
            <span>Current position</span>
          </div>
          <div>
            <span>{user.Designation}</span>
          </div>
          <div className='key-label'>
            <span>Current Skills</span>
          </div>
          <div className='key-value'>
            <ul>
             {user.Skills.map((item,index) => (
              <li key={index}>
                <span>{item}</span>
              </li>          
              ))}
            </ul>
          </div>
        </div>
    </div>
  );
}