import { LanguageProvider } from './i18n/LanguageContext.tsx';
import { BookingProvider } from './booking/BookingContext.tsx';
import { BookingCard } from './components/Layout/BookingCard.tsx';
import { Header } from './components/Layout/Header.tsx';
import { ProgressBar } from './components/Layout/ProgressBar.tsx';
import { BackButton } from './components/Layout/BackButton.tsx';
import { Footer } from './components/Layout/Footer.tsx';
import { StepRenderer } from './booking/components/StepRenderer.tsx';
import './App.css';

function App() {
  return (
    <LanguageProvider>
      <BookingProvider>
        <div className="app">
          <div className="booking-layout">
            <BookingCard>
              <Header />
              <div className="step-content">
                <StepRenderer />
              </div>
            </BookingCard>
            <ProgressBar />
            <BackButton />
            <Footer />
          </div>
        </div>
      </BookingProvider>
    </LanguageProvider>
  );
}

export default App;
