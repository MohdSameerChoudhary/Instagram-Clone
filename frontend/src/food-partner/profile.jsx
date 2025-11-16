import React, { useState, useEffect}  from 'react'
import '../styles/vars.css'
import '../styles/profile.css'
import { useParams } from 'react-router-dom'
import sami from '../assets/sami.jpg'
import { Link } from 'react-router-dom'
import axios from 'axios'


const Profile = ({ partner = {} }) => {
  const { id } = useParams();
  console.log("id is ",id);
  const [profile, setProfile] = useState([])
  const [video, setVideo] = useState([])
  // partner prop can include avatar, name, address, stats, and videos


  useEffect(()=>{
    axios.get(`http://localhost:3000/api/food-partner/${id}`, { withCredentials: true })
    .then(response =>{ 
     console.log(response.data.foodItemsByFoodPartner)
     setVideo(response.data.foodItemsByFoodPartner)
     setProfile(response.data.foodPartner);
     
    }).catch((error => {"error",error}))
  },[id])

  return (
    <main className="partner-profile">
      <header className="profile-header">
        <div className="avatar" aria-hidden >
           <img className="avatar" alt="partner avatar" src={sami} />
        </div>
        <div className="profile-meta">
          <div style={{display:'flex',alignItems:'center',gap:'0.5rem'}}>
            <span className="business-name">{profile.businessName}</span>
            <span className="address">{profile.address}</span>
          </div>
        </div>
      </header>

      <section className="stats-row" aria-label="stats">
        <div className="stat">
          <div className="label">total meals</div>
          <div className="value">{video.length}</div>
        </div>
        <div className="stat">
          <div className="label">customer serve</div>
          <div className="value">{partner.customers ?? '15K'}</div>
        </div>
      </section>

      <div className="divider" />

      <section className="video-grid" aria-label="partner videos">
        {video.map(v => (
          <article className="grid-item" key={v._id}>
            {/* placeholder: replace img with <video> when real src available */}
            {v.video ? <video src={v.video} muted loop playsInline /> : <img alt="video placeholder" src={`https://picsum.photos/seed/${v._id}/600/600`} />}
          </article>
        ))}
      </section>
    </main>
  )
}

export default Profile