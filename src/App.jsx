import { Routes, Route } from 'react-router-dom';
import Container from '@mui/material/Container';
import NavBar from './components/NavBar';
import HomePage from './pages/HomePage';
import DetailPage from './pages/DetailPage';
import SavedPage from './pages/SavedPage';
import SampleClassComponent from './components/SampleClassComponent';

function App() {
  return (
    <div>
      <NavBar />
      <Container sx={{ mt: 10, mb: 4 }}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/detail/:code" element={<DetailPage />} />
          <Route path="/saved" element={<SavedPage />} />
        </Routes>
        <SampleClassComponent />
      </Container>
    </div>
  );
}

export default App;
