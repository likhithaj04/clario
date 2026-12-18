import './App.css'
import {Routes,Route}  from 'react-router-dom'
import UploadData from './UploadData'
import Signup from './user/Signup'
import Login from './user/Login'
import Home from './user/Home'
import Layout from './workSpace/Layout'
import Spreadsheet from './workSpace/Spreadsheet'
import { DatasetProvider } from './context/DatasetContext'
import Statistics from './workSpace/Statistics'
import CategoricalAnalysis from './workSpace/CategoricalAnalysis'
import CorrelationAnalysis from './workSpace/CorrelationAnalysis'
import LandingPage from './Home/LandingPage'
// import DatasetOverview from './workSpace/DatasetOverview'

function App() {

  return (
    <>
    <DatasetProvider>
    <Routes>
      <Route path='/' element={<LandingPage/>}/>
      <Route path='/upload' element={<UploadData/>}/>
      <Route path='/home' element={<Home/>}/>
      {/* <Route path='/signup' element={<Signup/>}/>
       <Route path='/login' element={<Login/>}/> */}

<Route path='/app/dataset/workspace' element={<Layout/>}>
<Route index element={<Spreadsheet/>}/>
<Route path='stats' element={<Statistics/>}/>
<Route path='categoricalstats' element={<CategoricalAnalysis/>}/>
<Route path='correlationAnalyis' element={<CorrelationAnalysis/>}/>



</Route>

    </Routes>
    </DatasetProvider>
    </>
  )
}

export default App
