import Container from './components/LogoContainer/LogoContainer'
import studentLogo from './assets/studentLogo.svg' 


function App() {

  return (
    <div className="main-container">
      <Container img={studentLogo} text="Student Management System"/>
    </div>
  )
}

export default App
