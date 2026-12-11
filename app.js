


 var marks = prompt("what are your marks")
 if(marks <= 100 && marks >= 90){
    console.log("grade = A+");
    
 }else if(marks <= 89 && marks >= 75){
    var strem = prompt("what is your strem \n 1) science \n 2) arts")
    if(strem == 1){
        console.log("grade A");
        
    }
    else if(strem == 2){
        console.log("grade B");
        
    }else{
        console.log("wrong strem");
        
    }
 }else if(marks <= 74 && marks >= 50){
    console.log("grade C");
    
 }else if(marks < 50 && marks >= 0){
    console.log("fail");
    
 }else{
   console.log("Invalid maeks");
   
 }

