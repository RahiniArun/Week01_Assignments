// Odd or Even

function isOddOrEven(num)
{
   // let num = 21
    if(num%2==0){
        console.log(num, " is the odd number")        
    }
    else{
        console.log(num, " is the even number");
        
    }
}

isOddOrEven(21)
isOddOrEven(10)

//Number Type

function numcheck(num){
    if(num > 0)
    {
        console.log(num ," is a positive number ");        
    }
    else if(num < 0)
    {
        console.log(num , " is a negative number");        
    }
    else
    {
        console.log(num , " is zero");        
    }
}
numcheck(0)
numcheck(100000)
numcheck(-345687)

// Conditional Statements

 function launchBrowser(browserName)
 {
    if(browserName=="Chrome")
    {console.log("Launched browser ", browserName);
    }
    else if(browserName=="Edge")
    {
        console.log("Launched browser ", browserName);    
    }
    else{
        console.log("Launched some other browser ",browserName);
    }
 }

 launchBrowser("Chrome")
 launchBrowser("Edge")
 launchBrowser("Safari")