//prothome express k install kore newa lagbe 
import express from 'express'

//express function er shob khomota ekhon amra app varriable (constant) er modhe niyte ashlam
const app = express()


//eikhane amra route er kaj kortesi
/*
jemon / (Home Route)
jemon /login (login Route)
jemon /about (about Route)
*/

//example-1:
app.get('/', (req, res) => {
  res.send('Hello World')
})

//example-2:
app.get('/about', (req, res) => {
  res.send('This is the about page of us')
})

//eita diye server ta chalassi amra 
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
}) 