import React, { useRef, useState } from 'react'
import '../styles/vars.css'
import '../styles/create-food.css'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'


const CreateFoodPartner = () => {
  const videoPreviewRef = useRef(null)

    const [ name, setName ] = useState('');
    const [ description, setDescription ] = useState('');
    const [ videoFile, setVideoFile ] = useState(null);
    const [ videoURL, setVideoURL ] = useState('');
    const [ fileError, setFileError ] = useState('');

    const navigate = useNavigate();

  const [loading, setLoading] = useState(false); // No-op to avoid lint complaints
  const [error, setError] = useState(''); // No-op to avoid lint complaints

  const onSubmit = async (e) =>{
    e.preventDefault();
    setError('')

    if (!videoFile) {
      setError('Please select a video file to upload.')
      return
    }

    const formData = new FormData();
    formData.append('foodName', name);
    formData.append('description', description);
    formData.append('video', videoFile);

    try {
      setLoading(true)
      const response = await axios.post("http://localhost:3000/api/food", formData, {
        withCredentials: true
      })
      console.log(response.data)
      navigate('/')
    } catch (err) {
      console.error(err)
      setError(err?.response?.data?.message || 'Upload failed')
    } finally {
      setLoading(false)
    }
  }

  const handleVideoChange = (e) => {
    const file = e.target.files?.[0]
    if (file && file.type.startsWith('video/')) {
      // Create a preview URL for the video
      const videoUrl = URL.createObjectURL(file)
      setVideoFile(file)
      setVideoURL(prev => {
        if (prev) URL.revokeObjectURL(prev)
        return videoUrl
      })
      setFileError('')
    } else {
      setVideoFile(null)
      setVideoURL('')
      setFileError('Please select a valid video file')
    }
  }

  // cleanup object URL when component unmounts or when video changes
  React.useEffect(() => {
    return () => {
      if (videoURL) URL.revokeObjectURL(videoURL)
    }
  }, [videoURL])

  return (
    <div className="create-food">
      <div className="create-card">
        <header className="create-header">
          <div>
            <h1 className="create-title">Create food item</h1>
            <div className="create-sub">Add a short video, name and description for the menu item</div>
          </div>
        </header>

        <form className="form" aria-label="Create food form"  onSubmit={onSubmit}>
          <div className="field">
            <label htmlFor="video">Upload video</label>
            <input id="video" name="video" type="file" accept="video/*" onChange={handleVideoChange} />
            <div ref={videoPreviewRef} className="video-preview">
              {videoURL ? (
                <video src={videoURL} controls autoPlay muted playsInline style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              ) : (
                'Video preview (select a file)'
              )}
            </div>
            {fileError && <div style={{ color: 'var(--primary)', marginTop: '0.5rem' }}>{fileError}</div>}
          </div>

          <div className="field">
            <label htmlFor="name">Name</label>
            <input
             value={name}
              onChange={(e) => setName(e.target.value)}
              required 
            id="name" name="name" type="text" placeholder="e.g. Spicy Chicken Combo" />
          </div>

          <div className="field">
            <label htmlFor="description">Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
             id="description" name="description" placeholder="Short description shown on the feed (max 2 lines)" />
          </div>

          <div className="actions">
            <button type="button" className="btn btn-ghost" onClick={() => navigate(-1)}>Cancel</button>
            <button type="submit" className="btn btn-primary" disabled={loading}>{loading ? 'Uploading...' : 'Create'}</button>
          </div>
          {error && <div style={{ color: 'red', marginTop: '0.5rem' }}>{error}</div>}
        </form>
      </div>
    </div>
  )
}

export default CreateFoodPartner