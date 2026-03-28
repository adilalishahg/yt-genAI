import { Link } from 'react-router-dom'

const Home = () => {
  return (
    <div className="home-page">
      <h1>Welcome to YT GenAI</h1>
      <p>Your AI-powered application</p>
      <div className="home-actions">
        <Link to="/login" className="btn btn-primary">Login</Link>
        <Link to="/register" className="btn btn-secondary">Register</Link>
      </div>
    </div>
  )
}

export default Home
