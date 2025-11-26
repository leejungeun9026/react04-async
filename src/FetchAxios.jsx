import axios from "axios";
import { useEffect, useState } from "react";

function FetchAxios() {
  const [temp, setTemp] = useState(true);
  const [desc, setDesc] = useState("");
  const [icon, setIcon] = useState("");
  const [isReady, setIsReady] = useState(false);

  const url = 'https://api.openweathermap.org/data/2.5/weather?q=London&units=metric&APPID=d9070ac6d07fab60c68b0192691cb753';

  // // fetch로 가져오기
  // useEffect(() => {
  //   fetch(url)
  //     .then(result => {
  //       console.log("fetch result : ", result);
  //       return result.json();
  //     })
  //     .then(jsonresult => {
  //       console.log("jsonresult : ", jsonresult);
  //       setTemp(jsonresult.main.temp);
  //       setDesc(jsonresult.weather[0].main);
  //       setIcon(jsonresult.weather[0].icon);
  //       setIsReady(true);
  //     })
  //     .catch(err => console.log(err))
  // });

  // axios로 가져오기
  useEffect(() => {
    axios.get(url).then(response => {
      console.log(response.data);
      setTemp(response.data.main.temp);
      setDesc(response.data.weather[0].main);
      setIcon(response.data.weather[0].icon);
      setIsReady(true);
    })
  })

  return (
    <div>
      {isReady && <div>
        <p>Temperature: {temp}</p>
        <p>Description: {desc}</p>
        <img src={`https://openweathermap.org/img/wn/${icon}.png`} alt="weather icon" />
      </div>}
    </div>
  )
}

export default FetchAxios