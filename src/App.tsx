import { BookingProvider } from './context/BookingContext'
import { HomePage } from './pages/HomePage'

export function App() {
  return (
    <BookingProvider>
      <HomePage />
    </BookingProvider>
  )
}

export default App
