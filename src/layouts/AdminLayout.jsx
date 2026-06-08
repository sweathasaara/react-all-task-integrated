import MainLayout from "./MainLayout";

const AdminLayout = ({ children }) => {
  return (
    <MainLayout>
      {children}
    </MainLayout>
  );
};

export default AdminLayout;