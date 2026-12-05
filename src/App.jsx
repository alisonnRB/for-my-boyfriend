import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Home from './pages/home';
import Text from './pages/text';

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/text" element={<Text />} />
        <Route path="*" element={<Home />} />
      </Routes>
    </BrowserRouter>
  );
}
