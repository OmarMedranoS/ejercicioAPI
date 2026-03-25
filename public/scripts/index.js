var dbBttn = document.getElementById('dbBttn');
var qrBttn = document.getElementById('qrBttn');

console.log(dbBttn)
console.log(qrBttn)
dbBttn.onclick = function checkDB(){
var db = true;
    console.log(db);
}

qrBttn.onclick = function sendQuery(){
    console.log("SELECT")
}