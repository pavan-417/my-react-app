import './index.css'
const UserProfile= (props) => { 
    const {userDetails} = props
    const {imageUrl,name,role} = userDetails
    return(
    <li className="user-card-container">
        
        <img src={imageUrl} className="avatar" />
        <div  className="user-details-container">
            <h2 className="user-name">{name}</h2>
            <p className="user-designation">{role}</p>
        </div>
    </li>
)}
export default UserProfile;