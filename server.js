//create a server

const express = require('express');
const app = express()
let products = require('/products')
const port = 3000

app.get('/', (req, res) => {
  res.send('hoii')
})
app.get('/profile', (req, res) => {
    res.json({
        name: 'ASHWIN',
        age: 30,
        email: 'ashwin@example.com'
    });
});


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})