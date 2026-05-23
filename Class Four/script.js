//prothome express k install kore newa lagbe 
import express from 'express'

//express function er shob khomota ekhon amra (app) varriable-(constant) er modhe niye ashlam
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







//-------------------------------MiddleWare--------------------------------------

/* 
Routes e hit korar age 
amra jokhon kono kaj korate chai 
tokhon middleware er dorkar hoy
*/

//Two types of using middleware

//eita app.use() korle joto route ase shob gulur age ei middle ware kaj korbe 

app.use(function(req,res,next){
    console.log('Middleware choltese');
    next(); //next na likhle request ta forward hobe na , erporer kaj gulu korbe na 
});


//example-2:
app.get('/about', (req, res) => {
  res.send('This is the not about the  page of us')
})



//-------------------------------Error Handeling--------------------------------------




app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).send('Something broke!');
});





//eita diye server ta chalassi amra 
app.listen(3000, () => {
  console.log('Server is running on http://localhost:3000')
}) 