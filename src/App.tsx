import './App.css';
import router from './routes';
import { RouterProvider } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthContext';
import { AchievementProvider } from './contexts/AchievementContext';

function App() {
  return (
    <AuthProvider>
      <AchievementProvider>
        <RouterProvider router={router} />
      </AchievementProvider>
    </AuthProvider>
  );
}

export default App;