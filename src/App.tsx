
import './App.css'
// import AppRouter from './AppRouter'
import { BrowserRouter as Router } from 'react-router-dom'
import AppRouter from './routes'

function App() {

  return (
    <>
    <Router>
      <AppRouter/>
    </Router>
    </>
  )
}

export default App
