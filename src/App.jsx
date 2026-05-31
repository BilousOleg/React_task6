import {
  Navigate,
  Route,
  BrowserRouter as Router,
  Routes,
} from 'react-router-dom';
import Header from './components/Header';
import RegistrationPage from './pages/RegistrationPage';
import LoginPage from './pages/LoginPage';
import NotFound from './pages/NotFound';
import CONSTANTS from './constants';

const {
  ROUTES: { LOGIN, REGISTER },
} = CONSTANTS;

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        {/* Оскільки домашньої сторінки у макеті не наведено, рероут на реєстрацію */}
        <Route index path="/" element={<Navigate to={REGISTER} />} />
        <Route path={REGISTER} element={<RegistrationPage />} />
        <Route path={LOGIN} element={<LoginPage />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  );
}

export default App;

