import styled from 'styled-components'

function ErrorMessage({ title = 'Something went wrong', message }) {
  return (
    <Box role="alert">
      <strong>{title}</strong>
      {message && <Details>{message}</Details>}
    </Box>
  )
}

export default ErrorMessage

const Box = styled.div`
  padding: 16px 20px;
  border: 1px solid ${({ theme }) => theme.colors.error};
  border-radius: ${({ theme }) => theme.radius};
  background: ${({ theme }) => theme.colors.surface};
  color: ${({ theme }) => theme.colors.error};
`

const Details = styled.p`
  margin: 6px 0 0;
  color: ${({ theme }) => theme.colors.text};
`
