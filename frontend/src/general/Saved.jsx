import React ,{useEffect,useState} from 'react'
import '../styles/vars.css'
import '../styles/home.css'
import axios from 'axios'

const Saved = () => {
  

  const [videos, setVideos] = useState([])
   console.log(videos)

      useEffect(() => {
        axios.get("http://localhost:3000/api/food/saved", { withCredentials: true })
            .then(response => {
                const savedFoods = response.data.savedFoods.map((item) => ({
                    _id: item.food._id,
                    video: item.food.video,
                    description: item.food.description,
                    likeCount: item.food.likeCount,
                    savesCount: item.food.savesCount,
                    commentsCount: item.food.commentsCount,
                    foodPartner: item.food.foodPartner,
                }))
                setVideos(savedFoods)
            })
    }, [])

     const removeSaved = async (item) => {
        try {
            await axios.post("http://localhost:3000/api/food/saved", { foodId: item._id }, { withCredentials: true })
            setVideos((prev) => prev.map((v) => v._id === item._id ? { ...v, savesCount: Math.max(0, (v.savesCount ?? 1) - 1) } : v))
        } catch {
            // noop
        }
    }


  return (
    <main style={{ padding: '1rem' }}>
      <h2 style={{ marginBottom: '0.75rem' }}>Saved</h2>
      <div className="video-grid">
        {videos.map(item => (
          <div className="grid-item" key={item._id}>
            {item.video ? (
              <video src={item.video} controls />
            ) : (
              <img alt={`saved-${item._id}`} src={`https://picsum.photos/seed/saved${item._id}/600/600`} />
            )}
          </div>
        ))}
      </div>
    </main>
  )
}

export default Saved
