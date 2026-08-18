import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";
import AppRoutes from "./routes/AppRoutes";
import {BrowserRouter as Router} from "react-router-dom";

function App() {
  return (
    <>
      <Router>
          <Navbar />

          <main>
            <AppRoutes />
          </main>

          <Footer />

          <WhatsAppButton />
      </Router>
    </>
  );
}

export default App;