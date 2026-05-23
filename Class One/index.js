
// task one - forEach
var arr =[1,2,13,14,]
arr.forEach(function(val)
{
    console.log(val+" hello world")
}
)

// task two - map

arr.map(function(val){
    return 13;
})

// t-3 array filter

let ans = arr.filter(function(val){
    if (val>3 ) return true
    else return false
})
console.log(ans);


// t-4 find 
let answer=arr.find(function(val){
    if(val==3) return val

})
// simillar thakle sudhu prothom ta return korbe amader kase 
console.log(answer)



//t-5   index-of
arr.indexOf(function(val){
    console.log(val)
})












// Object
// Everything in javasript is called object(key-value pair) 

let obj = {
    name:"Sajid",
    age:"12"
}




// Async Function 
async function absc(){
    var blob = await fetch(`https://randomuser.me/api/`);
    var ans = await blob.json();
    console.log(ans)
    
}

absc();


/* The class two starts with this */
