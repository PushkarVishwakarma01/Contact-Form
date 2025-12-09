import "./App.css";
import Navigation from "./components/Navigation/Navigation";
import ContactHeader from "./components/ContactHeader/ContentHeader";
import ContactForm from "./components/ContactForm/ContactForm";

function App() {
  return (
    <>
      <Navigation></Navigation>
      <div className="main_container">
        <ContactHeader></ContactHeader>
        <ContactForm></ContactForm>
      </div>
    </>
  );
}

export default App;
