import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Musicians from "./components/Musicians";
import Testimonials from "./components/Testimonials";
import Events from "./components/Events";
import Contacts from "./components/Contacts";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50">
      <Header />
      <main>
        <Hero />
        <Services />
        <Musicians />
        <Testimonials />
        <Events />
        <Contacts />
      </main>
      <Footer />
    </div>
  );
}

export default App;
