import './App.css'
import Card from './Components/Card';
import { RatingColour } from './Components/Card';

function App() {
  return (
    <>
      <h1>Resorts Lite</h1>
      <hr></hr>
      <Card image="src\assets\images\1.jpg" country="Indonesia" resort="Gili Air Hotel" id="1" rating="4.8" price="589"/>
      <Card image="src\assets\images\2.jpg" country="Seychelles" resort="Hilton Resort" id="2" rating="4.2" price="629"/>
      <Card image="src\assets\images\3.jpg" country="US Virgin Islands" resort="Goa Resort" id="3" rating="3.5" price="485"/>
      <Card image="src\assets\images\4.jpg" country="Bahamas" resort="Kuredu Resort" id="4" rating="4.1" price="729"/>
      <Card image="src\assets\images\5.jpg" country="Mauritius" resort="Trou D'eau Douce" id="5" rating="4.9" price="877"/>
      <Card image="src\assets\images\6.jpg" country="Bermuda" resort="Staniel Cay Hotel" id="6" rating="3.2" price="365"/>
    </>
  )
}

export default App
