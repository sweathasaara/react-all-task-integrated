import { AuthProvider } from "./context/AuthContext";
import { MovieProvider } from "./context/MovieContext";
import { SubscriberProvider } from "./context/SubscriberContext";
import { TaskProvider } from "./context/TaskContext";
import { ThemeProvider } from "./context/ThemeContext";
import AppRoutes from "./routes/AppRoutes";

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <MovieProvider>
          <SubscriberProvider>
            <TaskProvider>
              <AppRoutes />
            </TaskProvider>
          </SubscriberProvider>
        </MovieProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;
