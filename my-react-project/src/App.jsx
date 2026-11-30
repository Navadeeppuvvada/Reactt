import { Fragment, useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import Welcome from './Welcome.jsx'
import Greeting from './Greeting.jsx'
import Arrow from './Arrow.jsx'
import PropExample1 from './PropExample1.jsx'
import StateComponent from './StateComponent.jsx'
import FragmentExample from './FragmentExample.jsx'
import Practice from './Practice.jsx'
import TextFieldEx from './TextFieldEx.jsx'
import Style from './Style.jsx'
import MaterialUI from './MaterialUI.jsx'
import MaterialUIBar from './MaterialUIBar.jsx'
import MaterialUITable from './MaterialUITable.jsx'
import FormHandle from './FormHandle.jsx'
import UseEffectEx from './useEffectEx.jsx'
import AxiosEx from './AxiosEx.jsx'
import UseContextEx from './UseContextEx.jsx'
import ApiEx from './ApiEx.jsx'


function App() {

  return (
    <>
    <h1> This is my first basic REACT project </h1>
    <br></br>
    <Welcome />
    <Greeting/>
    <Arrow/>
    <PropExample1/> 
    <StateComponent/>
    <FragmentExample/>
    <Practice/>
    <Style/>
    <TextFieldEx/>
    <MaterialUI/>
    <MaterialUIBar/>
   <MaterialUITable/>
   <FormHandle />
   <UseEffectEx/>
   <UseContextEx/>
   <AxiosEx/>
   <ApiEx/>
    </>
  )
}

export default App
