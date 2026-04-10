import AuthPage from "./components/AuthPage";
import Container from "./components/Container";
import Navbar from "./components/Navbar";
import DashboardPage from "./components/DashboardPage";
import { useAppContext } from "./context/AppContext";

const AppContent = () => {
  const { user } = useAppContext();
  const isSignedIn = !!user;

  return (
    <>
      <Navbar />
      <Container>
        {isSignedIn && user ? <DashboardPage /> : <AuthPage />}
      </Container>
    </>
  );
};

const App = () => {
  return (
    <div>
      <AppContent />
    </div>
  );
};

export default App;