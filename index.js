const express = require('express');
const bodyparse = require('body-parser');
const route = require('./routes/todoroute');

const server = express();

server.use(express.static('public'));
server.use(bodyparse.urlencoded({extended:true}));

server.set('view engine','ejs');

server.use('/', route);

server.listen(3000, (err) => {
    if(!err){
        console.log('Server is running on port 3000');
    }else{
        console.log('Error:', err);
    }
});
