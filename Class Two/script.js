const fs = require('fs');

fs.writeFile("hey.txt","hey hello how are you ", function(err){
    if(err) console.error(err);
    else console.log('Done');
})
