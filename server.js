const express = require("express");
const axios = require("axios");
const dotenv = require("dotenv");

// 環境変数を読み込む
dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// publicフォルダ配下の静的ファイル（HTML, CSS, JS）を公開
app.use(express.static("public"));

// 天気データ取得用エンドポイント
app.get("/weather", async (req, res) => {
  const city = req.query.city;
  const apiKey = process.env.API_KEY;

  if (!city) {
    return res.status(400).json({ error: "都市名を入力してください" });
  }

  try {
    // OpenWeatherMap APIを呼び出し（units=metricで摂氏温度を取得）
    const response = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${apiKey}`
    );

    // 取得した天気データをクライアントに返却
    res.json(response.data);
  } catch (error) {
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ error: "都市が見つかりませんでした" });
    }
    res.status(500).json({ error: "天気情報の取得に失敗しました" });
  }
});

// サーバー起動
app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
/*
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
*/