
import '../App.css'
import Eventlist from '../components/Eventlist';
import mitbillede from "../assets/kalender.jpg"; 
import minvideo from "../assets/moede.mp4";
import Searchfield from '../components/Searchfield';
import { useState } from 'react';

const events = [
  {id: 1, title: "Møde", date: "2026-02-10", description: "Fællesmøde i kantinen"},
  {id: 2, title: "Workshop", date: "2026-03-05", description: "Workshop i værkstedet"},
  {id: 3, title: "Foredrag", date: "2026-05-15", description: "Inspirerende foredrag i salen"}, 
  {id: 4, title: "Sommerfest", date: "2026-06-20", description: "Sommerfest med mad og musik"},
  {id: 5, title: "Netværksmøde", date: "2026-08-10", description: "Netværksmøde for medlemmer"}
];

function DefaultPage() {

  const [filter, setFilter] = useState("");

  function handleinput(event) {
    setFilter(event.target.value);
  }

  const sorteretliste = events.toSorted((a,b) =>
  a.date.localeCompare(b.date, "da", {sensitivity: "case"})
);

  const filtereretliste = sorteretliste.filter(event=> 
    event.title.toLowerCase().includes(filter.toLowerCase()) ||
    event.description.toLowerCase().includes(filter.toLowerCase())

);

  return (
    <main>
      <img src={mitbillede} alt="Dette er et billede af en kalender" width="150"/>
      <Searchfield inputhandler={handleinput} filter={filter}/>
      <Eventlist events={filtereretliste}/>

      <video src={minvideo} width="320" height="240" controls></video>
     
    </main>
  )
}

export default DefaultPage
