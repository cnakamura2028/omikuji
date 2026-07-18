function omikujishow(){
    const omikuji = new Array("大吉", "中吉", "小吉", "凶");

            var number1 = Math.random();
            var number2 = number1*4;
            var number = Math.floor(number2);
            var message = omikuji[number];

            var object = document.getElementById("omikuji");
            object.innerText = message;

            var button = document.getElementById("button");
            button.innerText = "もう一度おみくじを引く";

            if(message == "大吉"){
              object.style.color = "red";
            }else if(message == "中吉"){
              object.style.color ="orange";
            }else if(message == "小吉"){
              object.style.color = "green";
            }else{
              object.style.color = "blue";
            }
            
}