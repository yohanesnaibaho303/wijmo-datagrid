import {  Route, Routes } from 'react-router-dom'
import EquipContainer from './equip/EquipContainer'
import EnergyContainer from './energy/EnergyContainer'
import * as wjcGrid from '@mescius/wijmo.react.grid';


const App = () => {
  return (

    <Routes>
      <Route path="/" element={<div>Home</div>} />
      <Route path="/equip" element={<EquipContainer />} />
      <Route path="/energy" element={<EnergyContainer />} />
    </Routes>
  )
}

export default App