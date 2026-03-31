import { Container } from '@mui/material';
import { DashboardView } from '@/features/dashboard/components/dashboard-view';

export default function DashboardPage() {
  return (
    <Container maxWidth="md">
      <DashboardView />
    </Container>
  );
}
