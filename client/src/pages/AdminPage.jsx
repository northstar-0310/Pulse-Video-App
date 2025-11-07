import { Layout } from '../components/layout/Layout';
import { AdminDashboard } from '../components/admin/AdminDashboard';

export const AdminPage = () => {
  return (
    <Layout useSidebar={true}>
      <AdminDashboard />
    </Layout>
  );
};
