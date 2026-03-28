import { Link } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useRegisterForm } from '../hooks/useRegisterForm'
import { FormInput } from '../components/FormInput'
import { PasswordInput } from '../components/PasswordInput'
import { PasswordStrength } from '../components/PasswordStrength'
import { ErrorMessage } from '../components/ErrorMessage'

const Register = () => {
  const { error, register } = useAuth()
  const { formik, handleSubmit } = useRegisterForm({
    onSubmit: async (values) => {
      await register(values)
    },
  })

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h2>Register</h2>
        <ErrorMessage message={error} />
        <form onSubmit={handleSubmit} noValidate>
          <FormInput
            label="Name"
            type="text"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            onBlur={formik.handleBlur}
            placeholder="Enter your name"
            disabled={formik.isSubmitting}
            hasError={!!(formik.touched.name && formik.errors.name)}
            errorMessage={formik.touched.name ? formik.errors.name : undefined}
          />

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
              showStrength
              strengthIndicator={<PasswordStrength password={formik.values.password} />}
            />
          </div>

          <div className="form-group">
            <label>Confirm Password</label>
            <PasswordInput
              name="confirmPassword"
              value={formik.values.confirmPassword}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="Confirm your password"
              disabled={formik.isSubmitting}
              hasError={!!(formik.touched.confirmPassword && formik.errors.confirmPassword)}
              errorMessage={formik.touched.confirmPassword ? formik.errors.confirmPassword : undefined}
            />
          </div>

          <button 
            type="submit" 
            className="btn btn-primary" 
            disabled={formik.isSubmitting}
          >
            {formik.isSubmitting ? 'Registering...' : 'Register'}
          </button>
        </form>
        <p className="auth-link">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  )
}

export default Register
