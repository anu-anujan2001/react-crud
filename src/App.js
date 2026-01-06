
import './App.css';
import {Provider} from 'react-redux'
import {store} from './store'
import Home from './components/Home';
import {BrowserRouter,Routes,Route} from 'react-router-dom'
import Insert from './components/Insert';
import Update from './components/Update';

function App() {
  return (
    <Provider store={store}>
      <div className="App">

      <BrowserRouter>
        <Routes>
          <Route path='/' element={<Home/>}/>
          <Route path='/add' element={<Insert/>}/>
          <Route path='/update/:id' element={<Update/>}/>
        </Routes>
      </BrowserRouter>
        
      </div>
    </Provider>
  );
}

export default App;
