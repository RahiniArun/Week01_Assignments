// using split()
function palindromeSplit(word)
{
    let originalstring = word
    let Charcount = originalstring.split("")
    let reversestring=""
    
    for(let i=Charcount.length-1; i>=0; i--)
    {
        reversestring=reversestring+Charcount[i]
        //break;
    }

    console.log(reversestring);
    
    if(originalstring===reversestring)
    {console.log("Given string is palindrome " , reversestring);}
    else
    {console.log("Given string is not a palindrome " , reversestring);}    
    
}

// USING charAt()

function palindromeCharAt(word){
    let originalString = word
    let reverseString = ""

    for(let i= originalString.length-1 ; i>=0 ; i--)
    {
        reverseString = reverseString + originalString.charAt(i)
    }
    console.log(reverseString);

    if(originalString===reverseString)
    {console.log("Given string is palindrome " , reverseString);}
    else
    {console.log("Given string is not a palindrome " , reverseString);}       
}

palindromeCharAt("mom")

//using integer

function palindromeInteger(num)
{
    let originalNumber = num
    let reverseNumber = 0

    while(num > 0)
    {
    let digit = num % 10
    reverseNumber = reverseNumber * 10 + digit;
    num = Math.floor(num/10) 
    }

    if(originalNumber==reverseNumber)
        {console.log("Given number is palindrome " , reverseNumber);}
    else
    {console.log("Given number is not a palindrome " , reverseNumber);}       
}
palindromeInteger(12321)