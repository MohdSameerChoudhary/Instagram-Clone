import React, { useEffect, useState, useRef } from 'react'
import axios from 'axios';

import '../styles/vars.css'
import '../styles/home.css'

const Home = () => { 

  const [videos, setVideos] = useState([]);
  const containerRef = useRef(null);
  
  
  useEffect(() =>{
   axios.get("http://localhost:3000/api/food", { withCredentials: true }).
   then(response =>{
    const foodItems = response.data.foodItems;
    console.log(foodItems);
    const updatedVideos = foodItems.map(item => ({
      id: item._id,
      desc: item.description,
      src: item.video,
      foodPartner :item.foodPartner,
      likeCount :item.likeCount,
      savesCount : item.savesCount
      
    }));
    setVideos(updatedVideos);
  });
}, []);
  useEffect(() => {
    // Observe video elements and autoplay the visible one, pause others
    if (!containerRef.current) return

    const container = containerRef.current
    const vids = container.querySelectorAll('video')
    if (!vids || vids.length === 0) return

  const pauseAll = () => vids.forEach(v => { try { v.pause() } catch (err) { console.debug(err) } })

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const video = entry.target
        if (entry.intersectionRatio >= 0.75) {
          // ensure other videos are paused
          vids.forEach(v => { if (v !== video) { try { v.pause() } catch (err) { console.debug(err) } } })

          const p = video.play()
          if (p && typeof p.then === 'function') {
            p.catch(() => {
              try { video.muted = true; video.play().catch(() => {}) } catch (err) { console.debug(err) }
            })
          }
        } else {
          try { video.pause() } catch (err) { console.debug(err) }
        }
      })
    }, { root: null, rootMargin: '0px', threshold: [0, 0.25, 0.5, 0.75, 1] })

    vids.forEach(v => observer.observe(v))

    const handleVisibility = () => { if (document.hidden) pauseAll() }
    document.addEventListener('visibilitychange', handleVisibility)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', handleVisibility)
    }
  }, [videos])

  async function likeVideo(item) {
        
        const response = await axios.post("http://localhost:3000/api/food/like", { foodId: item.id }, {withCredentials: true})

        if(response.data.like){
            
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount + 1 } : v))
        }else{
            
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, likeCount: v.likeCount - 1 } : v))
        }
        
    }

   async function saveVideo(item) {
    
        const response = await axios.post("http://localhost:3000/api/food/save", { foodId: item.id }, { withCredentials: true })
        
        if(response.data.save){
            console.log("Video Saved")
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, savesCount: v.savesCount + 1 } : v))
        }else{
            console.log("Video Unsaved")
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, savesCount: v.savesCount - 1 } : v))
        }
    }

  return (
    <>
    <div className="feed" role="feed" aria-label="Video feed" ref={containerRef}>
      {videos.map(item => (
        <section className="feed-item" key={item.id} aria-roledescription="video item">
          {/* Video element: src from backend */}
          <video
            className="video-el"
            src={item.src}
            muted 
            loop
            playsInline
            preload="metadata"
            aria-hidden={item.src ? 'false' : 'true'}
          />

          <div className="video-overlay">
            <div className="video-meta">
              <p className="desc">{item.desc}</p>
             <a className="visit-btn" href={`/food-partner/${item.foodPartner}`}>Visit store</a>
            </div>
          </div>

          {/* right-side action buttons */}
          <div className="video-controls">
            <div className="control-btn">
              <button onClick={()=>likeVideo(item)} aria-label="like" type="button"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 21s-7.5-4.35-9-6.2C1.5 12.9 2 8.5 5 6.5 7 5 9 5.7 12 8c3-2.3 5-3 7-1.5 3 2 3.5 6.4 2 8.3C19.5 16.65 12 21 12 21z" stroke="white" strokeWidth="1.2" fill="rgba(255,255,255,0.12)"/></svg></button>
              <div className="control-count">{item.likeCount ?? item.likes ?? 0}</div>
            </div>

            <div className="control-btn">
              <button onClick={()=>saveVideo(item)}  aria-label="save" type="button"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 2h12v18l-6-3-6 3V2z" stroke="white" strokeWidth="1.2" fill="rgba(255,255,255,0.06)"/></svg></button>
              <div className="control-count">{item.savesCount ?? item.save ?? 0}</div>
            </div>

            <div className="control-btn">
              <button aria-label="comment" type="button"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v10z" stroke="white" strokeWidth="1.2" fill="rgba(255,255,255,0.06)"/></svg></button>
              <div className="control-count">45</div>
            </div>
          </div>
        </section>
      ))}
    </div>

    <nav className="bottom-nav" role="navigation" aria-label="main navigation">
      <a className="nav-btn" href="/">
        <svg className="nav-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 11.5L12 4l9 7.5" stroke="white" strokeWidth="1.2"/><path d="M5 21V12h14v9" stroke="white" strokeWidth="1.2"/></svg>
        <span className="nav-label">home</span>
      </a>
      <a className="nav-btn" href="/saved">
        <svg className="nav-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 2h12v18l-6-3-6 3V2z" stroke="white" strokeWidth="1.2"/></svg>
        <span className="nav-label">saved</span>
      </a>
    </nav>
    </>
  )
}

export default Home