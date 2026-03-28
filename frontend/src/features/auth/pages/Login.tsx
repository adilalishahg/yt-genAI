import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useLoginForm } from '../hooks/useLoginForm'
import { FormInput } from '../components/FormInput'
import { PasswordInput } from '../components/PasswordInput'
import { ErrorMessage } from '../components/ErrorMessage'

const Login = () => {
  const { error, login } = useAuth()
  const { formik, handleSubmit } = useLoginForm({
    onSubmit: async (values) => {
      await login(values)
    },
  })

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Login</h2>
        <ErrorMessage message={error} />
        <form onSubmit={handleSubmit} noValidate>
          <FormInput
            label="Email"
            type="email"
            name="email"
            value={formik.values.email}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Enter your email"
            disabled={formik.isSubmitting}
            hasError={!!(formik.touched.email && formik.errors.email)}
            errorMessage={formik.touched.email ? formik.errors.email : undefined}
          />

          <div className="form-group">
            <label>Password</label>
            <PasswordInput
              name="password"
              value={formik.values.password}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Enter your password"
              disabled={formik.isSubmitting}
              hasError={!!(formik.touched.password && formik.errors.password)}
              errorMessage={formik.touched.password ? formik.errors.password : undefined}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? 'Logging in...' : 'Login'}
          </button>
        </form>
        <p className="auth-link">
          Don't have an account? <Link to="/register">Register</Link>
        </p>
      </div>
    </div>
  )
}

export default Login
