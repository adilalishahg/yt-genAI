import type { ZodSchema } from 'zod'

export function validateWithZod<T>(schema: ZodSchema<T>) {
  return (values: T) => {
    try {
      schema.parse(values)
      return {}
    } catch (error: any) {
      const errors: Record<string, string> = {}
      
      if (error.errors) {
        error.errors.forEach((err: any) => {
          const path = err.path.join('.')
          if (!errors[path]) {
            errors[path] = err.message
          }
        })
      }
      
      return errors
    }
  }
}
