import { Layout } from '../components/layout/Layout';
import { Dashboard } from '../components/dashboard/Dashboard';
import { AdminDashboard } from '../components/admin/AdminDashboard';
import { useAuth } from '../hooks/useAuth';
import { USER_ROLES } from '../utils/constants';

export const DashboardPage = () => {
  const { user } = useAuth();
  const isAdmin = user?.role === USER_ROLES.ADMIN;

  return (
    <Layout useSidebar={isAdmin}>
      {isAdmin ? <AdminDashboard /> : <Dashboard />}
    </Layout>
  );
};
