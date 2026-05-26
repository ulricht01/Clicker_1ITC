"use client"

import InfoBar from "@/components/TopBar/InfoBar";
import Footer from "@/components/Footer/Footer";
import Tlacitko from "@/components/Tlacitko/Tlaticko";
import InputUser from "@/components/InputUser/InputUser";
import Upgrade from "@/components/Upgrades/Upgrade";
import { useEffect, useState } from "react";

export default function Home() {

  const [score, setScore] = useState(0)
  const [uroven, setUroven] = useState(1)
  const [cas, setCas] = useState(60)
  const [maxUroven, setMaxUroven] = useState(10)
  const [hrac, setHrac] = useState("")
  const [visible, setVisible] = useState(true)
  const [clickPower, setClickPower] = useState(1)
  
  const onChangeHrac = (e) => {
    setHrac(e.target.value)
  }

    const handleClick = () => {
        setVisible(!visible)
        setCas(60)
    }

  const pridejSkore = () => {
    setScore(prev => prev + clickPower)
  }

  useEffect(()=> {
    const interval = setInterval(()=> {
        setCas(prev => prev - 1)
      }, 1000)

      return () => clearInterval(interval)
    }, [])

    const handleUpgradeClick = (cena : number, name: string) => {
      
      
      if (score >= cena) {
        setScore(prev => prev - cena)

        if(name === "Click Power!"){
          setClickPower(prev => prev*2)
        }
        else if(name === "Auto Click!"){
          // Logika pro auto-click
        }
        else if(name === "Next Level!"){
          setUroven(prev => prev + 1)
        }
      }
    }

  return (
    <div className="flex flex-col justify-between items-center h-screen">
      {visible && ( 
      <InputUser handleClick={handleClick} user={hrac} onChangeUser={onChangeHrac}></InputUser>
      )}
      <InfoBar 
        uroven={uroven}
        maxUroven={maxUroven}
        cas={cas}
        hrac={hrac}
        score={score}
      ></InfoBar>
      <div className="flex-1 flex items-center justify-center">
        <Tlacitko handleClick={pridejSkore}></Tlacitko>
      </div>
      <div className="flex gap-20 border-1 border-gray-300 py-10 bg-gray-100 w-9/10 justify-center shadow-md rounded-xl mt-auto">
        <Upgrade 
          nazev="Click Power!"
          popis="Doubles the click power!"  
          cena={50}
          handleClick={handleUpgradeClick}
        >
        </Upgrade>
        <Upgrade 
          nazev="Auto Click!"
          popis="Auto clicks for you!"  
          cena={100}
          handleClick={handleUpgradeClick}
        >
        </Upgrade>
        <Upgrade 
          nazev="Next Level!"
          popis="Proceed to the next level!"  
          cena={150}
          handleClick={handleUpgradeClick}
        >
        </Upgrade>
      </div>
      <Footer autor="Tomáš Ulrich"></Footer>
    </div>
  );
}
