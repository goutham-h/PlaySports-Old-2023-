const express = require('express')
const app = express()
app.use(express.json());
app.get('/', (req, res) => {
    res.send('GET request to the homepage')
})
app.post('/', (req, res) => {
    res.send('POST request to the homepage')
})
app.post('/test', (req, res) => {
    console.log(req.body)
})
app.delete('/', (req, res) => {
    res.send('DELETE request to the homepage')
})
app.put('/', (req, res) => {
    res.send('PUT request to the homepage')
})
app.patch('/', (req, res) => {
    res.send('PATCH request to the homepage')
})
app.head('/', (req, res) => {
    res.send('head request to the homepage')
})
app.options('/', (req, res) => {
    res.send('options request to the homepage')
})
app.all('/secret', (req, res, next) => {
    console.log('Accessing the secret section ...')
    next()
})
app.listen(3000, () => console.log(`Example app listening on port 3000!`)); 