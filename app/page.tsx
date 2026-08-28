"use client";

import { use, useState } from "react";
import { VideoGame } from "./_types/video-game";

export default function Home() {

  // Servira plus tard
  const [videoGames, setVideoGames] = useState<VideoGame[]>([]);

  const [loveList , setLoveList] = useState(["cooking","baking","eating"])
  const [userAge , setUserAge] = useState(17)
  const [bombCounter , setBobCounter] = useState(10)
  const [lightMode , setLightMode] = useState(true)
  const [name , setName] = useState("")
  const [colour , setColour] = useState("cyan")

  const [gameName , setGameName] = useState("")
  const [nbPlayers, setNbPlayers] = useState(0)
  const [isReleased , setIsReleased] = useState(false)
  const [gameGenres , setGameGenres] = useState("")
  const [gameMode , setGameMode] = useState("")

  function tickBomb(){
    if(bombCounter != 0){
      setBobCounter(bombCounter - 1)
    }
  }

  function switchModes(){
    setLightMode(!lightMode)
  }

  function sayHi(){
    window.alert("Salut " + name + "!")
  }

  function addGame(){
    setVideoGames([
      ...videoGames,
      new VideoGame(gameName, nbPlayers, isReleased, gameGenres.split(","), gameMode)
    ])
  }

  function displayGames(){
    if(videoGames.length == 0){
      return <div>
        Aucun jeu n'a été ajouté à la liste
      </div>
    }
  }

  function removeGame(){
    setVideoGames(videoGames.slice(0,videoGames.length - 1))
  }

  function increasePlayers(){
    for(let i = 0; i < videoGames.length; i++){
      const videoGameCopy : VideoGame[] = [...videoGames]
      videoGameCopy[i].nbPlayers++

      setVideoGames(videoGameCopy)
    }
  }

  return (
    <div className="w-5xl m-auto mt-2">

      {/* Rangée du titre */}
      <div className="flex align-items-center bg-gray-100 rounded-lg p-3 py-6">
        <h1 className="text-2xl weight-bold">Le laboratoire 2 est dynamique 🗿</h1>
      </div>

      <div className="flex mt-2 gap-3">

        {/* Exercice 2 : liste */}
        <div className="bg-gray-100 rounded-lg p-2 flex-1">
          <ul className="list-disc ml-4">
              {loveList.map(
                (i) => <li key ={i}>{i}</li>
              )}
          </ul>
        </div>

        {/* Exercice 3 : condition */}
        <div className="bg-gray-100 rounded-lg p-2 flex-1 flex items-center">
          <div>J'aime les <span>{userAge >= 18 ? "cigarretes" : "LEGO starwars"}</span>.</div>
        </div>

        {/* Exercice 4 : événement */}
        <div className="bg-gray-100 rounded-lg p-2 flex-1">
          <button className="border-gray-500 border-1 px-2 rounded-sm bg-gray-200 my-2 cursor-pointer active:bg-gray-300" onClick={tickBomb}>Chatouiller la bombe</button>
          <p>Clics restants : {bombCounter} {bombCounter == 0 ? "💥" : "💣"}</p>
        </div>
      </div>

      <div className="flex mt-2 gap-3">

        {/* Exercice 5 : thème */}
        <div className={`${lightMode ? "light" : "dark"} rounded-lg p-2 flex-1`}>
          <button onClick={switchModes} className="border-gray-500 border-1 px-2 rounded-sm bg-gray-200 my-2 cursor-pointer active:bg-gray-300">Changer le fond</button>
        </div>

        {/* Exercice 6 : saluer */}
        <div className="bg-gray-100 rounded-lg p-2 flex-1">
          <input type="text" onChange={(e) => setName(e.target.value)} className="bg-white px-2 border-1 border-gray-500 rounded-sm mr-1" />
          <button onClick={sayHi} className="border-gray-500 border-1 px-2 rounded-sm bg-gray-200 my-2 cursor-pointer active:bg-gray-300">Saluer</button>
        </div>

        {/* Exercice 7 : couleur de fond */}
        <div className={`rounded-lg p-2 flex-1 ${colour}`}>
          <select onChange={(e) => setColour(e.target.value)}  name="backgroundColor" className="border-gray-500 border-1 px-2 py-1 rounded-sm bg-gray-200 my-2 cursor-pointer">
            <option value="cyan">Bleu</option>
            <option value="red">Rouge</option>
            <option value="amber">Jaune</option>
          </select>
        </div>
      </div>

      <div className="flex mt-2 gap-3">

        {/* Exercice 8 : grand formulaire */}
        <div className="bg-gray-100 rounded-lg p-2 flex-3">
          <div className="">
            <div className="mb-1">
              Nom : <input onChange={(e) => setGameName(e.target.value)} type="text" name="vgName" className="bg-white px-2 border-1 border-gray-500 rounded-sm mr-1" />
            </div>
            <div className="mb-1">
              Nombre maximal de joueurs : <input onChange={(e) => setNbPlayers(e.target.value)} type="number" name="vgNbPlayers" className="bg-white px-2 border-1 border-gray-500 rounded-sm mr-1" />
            </div>
            <div className="mb-1">
              Jeu sorti <input checked={isReleased} onChange={(e) => setIsReleased(e.target.checked)} type="checkbox" name="vgReleased" />
            </div>
            <div className="mb-1">
              Genres (séparés par des virgules, sans espaces) : <input onChange={(e) => setGameGenres(e.target.value)} type="text" name="vgGenre" className="bg-white px-2 border-1 border-gray-500 rounded-sm mr-1" />
            </div>
            <div>
              Mode de jeu :
            </div>
            <div>
              → Hors ligne <input type="radio" name="vgMode" value="hors ligne" checked={gameMode == `hors ligne`} onChange={(e) => setGameMode(e.target.value)} />
            </div>
            <div>
              → En ligne <input type="radio" name="vgMode" value="en ligne" checked={gameMode == `en ligne`} onChange={(e) => setGameMode(e.target.value)}/>
            </div>
            <div className="mb-1">
              → En ligne et hors ligne <input type="radio" name="vgMode" value="en ligne et hors ligne" checked={gameMode == `en ligne et hors ligne`} onChange={(e) => setGameMode(e.target.value)}/>
            </div>
            <button onClick={addGame} className="border-gray-500 border-1 px-2 rounded-sm bg-gray-200 my-2 cursor-pointer active:bg-gray-300">Créer le jeu</button>
          </div>
        </div>

        <div className="flex-2">

          {/* Exercice 9 : condition */}
          <div className="bg-gray-100 rounded-lg p-2 basis-full">
            {displayGames()}
            {videoGames.map((v) =>
              <div key={v.name}>• {v.name} ({v.genre.map((g) => <span key={g}>{g} </span>)}) se joue jusqu'à {v.nbPlayers} joueur(s) {v.mode} et {v.released ? 'est déjà sorti' : 'n\'est pas encore sorti'}.</div>
            )}
          </div>

          <div className="flex mt-2 gap-3">

            {/* Exercice 10 : retirer dernier élément tableau */}
            <div className="bg-gray-100 rounded-lg p-2 flex-1">
              <button onClick={removeGame} className="border-gray-500 border-1 px-2 rounded-sm bg-gray-200 my-2 cursor-pointer active:bg-gray-300">Retirer dernier jeu</button>
            </div>

            {/* Exercice 11 : modifier tous les objets d'un tableau */}
            <div className="bg-gray-100 rounded-lg p-2 flex-1">
              <button onClick={increasePlayers} className="border-gray-500 border-1 px-2 rounded-sm bg-gray-200 my-2 cursor-pointer active:bg-gray-300">+1 joueur</button>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
