function pingPong(){
    for(let i = 1; i<=20; i++){
        let output = "";
        
        if(i%3 === 0){
            output += "ping";
        }
        if(i%5===0){
            output += "pong"
        }

        console.log(output || i)
    }
}

pingPong();