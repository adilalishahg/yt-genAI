interface ErrorMessageProps {
  message: string
}

export const ErrorMessage = ({ message }: ErrorMessageProps) => {
  if (!message) return null

  return (
    <div className="error-message">
      {message}
    </div>
  )
}
