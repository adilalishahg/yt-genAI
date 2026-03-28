import { useState } from 'react'

const ResumeBuilder = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    summary: '',
    experience: '',
    education: '',
    skills: '',
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleGenerate = async () => {
    // TODO: Add AI resume generation API call
    console.log('Generate Resume:', formData)
  }

  return (
    <div className="resume-builder">
      <div className="resume-header">
        <h1>AI Resume Builder</h1>
        <p>Create professional resumes with AI assistance</p>
      </div>

      <div className="resume-content">
        <div className="resume-form">
          <h2>Your Information</h2>
          
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
            />
          </div>

          <div className="form-group">
            <label>Phone</label>
            <input
              type="tel"
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="+1 234 567 8900"
            />
          </div>

          <div className="form-group">
            <label>Professional Summary</label>
            <textarea
              name="summary"
              value={formData.summary}
              onChange={handleChange}
              placeholder="Brief summary about yourself..."
              rows={4}
            />
          </div>

          <div className="form-group">
            <label>Work Experience</label>
            <textarea
              name="experience"
              value={formData.experience}
              onChange={handleChange}
              placeholder="Your work experience..."
              rows={6}
            />
          </div>

          <div className="form-group">
            <label>Education</label>
            <textarea
              name="education"
              value={formData.education}
              onChange={handleChange}
              placeholder="Your education background..."
              rows={4}
            />
          </div>

          <div className="form-group">
            <label>Skills</label>
            <input
              type="text"
              name="skills"
              value={formData.skills}
              onChange={handleChange}
              placeholder="JavaScript, React, Node.js..."
            />
          </div>

          <button onClick={handleGenerate} className="btn btn-primary">
            Generate Resume with AI
          </button>
        </div>

        <div className="resume-preview">
          <h2>Preview</h2>
          <div className="preview-content">
            <p>Your resume preview will appear here...</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ResumeBuilder
