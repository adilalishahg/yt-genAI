import { useFormik } from 'formik'
import { loginSchema } from '../schemas/authSchemas'
import type { LoginFormValues } from '../schemas/authSchemas'

interface UseLoginFormProps {
  onSubmit: (values: LoginFormValues) => Promise<void>
}

export const useLoginForm = ({ onSubmit }: UseLoginFormProps) => {
  const formik = useFormik<LoginFormValues>({
    initialValues: {
      email: '',
      password: '',
    },
    validate: (values) => {
      const result = loginSchema.safeParse(values)
      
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
      await onSubmit(values)
      setSubmitting(false)
    },
  })

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    
    formik.setTouched({
      email: true,
      password: true,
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
