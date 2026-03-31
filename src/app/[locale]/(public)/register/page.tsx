import { Container } from '@mui/material';
import { RegisterForm } from '@/features/auth/components/register-form';

export default function RegisterPage() {
  return (
    <Container maxWidth="sm">
      <RegisterForm />
    </Container>
  );
}
