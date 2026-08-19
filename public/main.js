const form = document.getElementById("weather-form");
const cityInput = document.getElementById("city-input");

const displayCity = document.getElementById("display-city");
const displayTemp = document.getElementById("display-temp");
const displayCondition = document.getElementById("display-condition");
const weatherIcon = document.getElementById("weather-icon");
const displayHumidity = document.getElementById("display-humidity");
const displayWind = document.getElementById("display-wind");
const displayPressure = document.getElementById("display-pressure");

// 天気データを取得して画面に反映する関数
async function fetchWeather(city) {
  try {
    // 自身のバックエンドサーバーのエンドポイントを叩く
    const res = await axios.get(`/weather?city=${encodeURIComponent(city)}`);
    const data = res.data;

    // 画面の更新
    displayCity.textContent = data.name;
    displayTemp.textContent = `${Math.round(data.main.temp)}°C`;
    displayCondition.textContent = data.weather[0].main;
    
    // アイコンの設定
    const iconCode = data.weather[0].icon;
    weatherIcon.src = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;
    weatherIcon.alt = data.weather[0].description;

    // 詳細項目の設定
    displayHumidity.textContent = `${data.main.humidity}%`;
    displayWind.textContent = `${data.wind.speed} m/s`;
    displayPressure.textContent = `${data.main.pressure} hPa`;

  } catch (error) {
    if (error.response && error.response.data && error.response.data.error) {
      alert(error.response.data.error);
    } else {
      alert("天気情報の取得に失敗しました。");
    }
  }
}

// フォーム送信時のイベントリスナー
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const city = cityInput.value.trim();
  if (city) {
    fetchWeather(city);
  }
});

// ページ初回読み込み時に初期値（Tokyo）の天気を取得
document.addEventListener("DOMContentLoaded", () => {
  fetchWeather(cityInput.value || "Tokyo");
});