import { Link } from 'react-router-dom'

const ResumeList = () => {
  // TODO: Fetch resumes from API
  const resumes = []

  return (
    <div className="resume-list">
      <div className="resume-list-header">
        <h1>My Resumes</h1>
        <Link to="/resume/create" className="btn btn-primary">
          Create New Resume
        </Link>
      </div>

      <div className="resume-grid">
        {resumes.length === 0 ? (
          <div className="empty-state">
            <h2>No resumes yet</h2>
            <p>Create your first AI-powered resume</p>
            <Link to="/resume/create" className="btn btn-primary">
              Get Started
            </Link>
          </div>
        ) : (
          resumes.map((resume: any) => (
            <div key={resume.id} className="resume-card">
              <h3>{resume.name}</h3>
              <p>{resume.createdAt}</p>
              <div className="resume-actions">
                <button className="btn btn-secondary">Edit</button>
                <button className="btn btn-secondary">Download</button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}

export default ResumeList
