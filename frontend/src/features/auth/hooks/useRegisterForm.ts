import { useFormik } from 'formik'
import { registerSchema } from '../schemas/authSchemas'
import type { RegisterFormValues } from '../schemas/authSchemas'

interface UseRegisterFormProps {
  onSubmit: (values: Omit<RegisterFormValues, 'confirmPassword'>) => Promise<void>
}

export const useRegisterForm = ({ onSubmit }: UseRegisterFormProps) => {
  const formik = useFormik<RegisterFormValues>({
    initialValues: {
      name: '',
      email: '',
      password: '',
      confirmPassword: '',
    },
    validate: (values) => {
      const result = registerSchema.safeParse(values)
      
      if (!result.success) {
        const errors: any = {}
        result.error.issues.forEach((err) => {
          const field = err.path[0] as string
          errors[field] = err.message
        })
        return errors
      }
      
      return {}
    },
    onSubmit: async (values, { setSubmitting }) => {
      const { confirmPassword, ...registerData } = values
      await onSubmit(registerData)
      setSubmitting(false)
    },
  })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    formik.setTouched({
      name: true,
      email: true,
      password: true,
      confirmPassword: true,
    })
    
    const errors = await formik.validateForm()
    
    if (Object.keys(errors).length === 0) {
      formik.handleSubmit()
    }
  }

  return {
    formik,
    handleSubmit,
  }
}
