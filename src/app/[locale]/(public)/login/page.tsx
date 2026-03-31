import { Container } from '@mui/material';
import { LoginForm } from '@/features/auth/components/login-form';

export default function LoginPage() {
  return (
    <Container maxWidth="sm">
      <LoginForm />
    </Container>
  );
}
