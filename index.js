const express = require('express')
const app = express()
const port = 3000
const data = {
  fishes:0,
  fishPerClick:1,
  fishPerSecond:0,
}

app.use(express.json())
app.use(express.static("public"))

app.get('/', (req, res) => {
  res.sendFile(__dirname + "/index.html")
})

app.get('/api/data', (req, res) => {
  res.json(data)
})

app.post('/api/data', (req, res) => {
  console.log(req.body)
  data.fishes = req.body.fishes
  data.fishPerClick = req.body.fishPerClick
  data.fishPerSecond = req.body.fishPerSecond
  console.log(data)
  res.status(200)
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
