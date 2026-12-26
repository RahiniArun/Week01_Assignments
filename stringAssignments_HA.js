function example1()
{
    s = "Hello World"
    splitword = s.split(" ")
    lastword = splitword[1]
    console.log("Example 1: ",lastword.length);    
}
example1()

function example2()
{
    s = " fly me to the moon "
    trimword = s.trim()
    splitword = trimword.split(" ")
    let count= splitword.length
    for(let i=0;i<=count;i++)
    {
        if(i==count)
        {  
           lastword = splitword[i-1]
           console.log("Example 2: ",lastword.length);
        }      
    }
    
}
example2()

function anagrams(string1, string2)
{
    let firstword = string1
    let secondword = string2
    firstwordCase = firstword.toUpperCase()
    secondwordCase = secondword.toUpperCase()
    firstwordSort = firstwordCase.split("").sort().join("")
    secondwordSort = secondwordCase.split("").sort().join("")
    console.log(firstwordSort);
    console.log(secondwordSort);
    if(firstwordSort===secondwordSort)
    {
         console.log("Given string is anagrams ");}
    else
    {
       // return fasle
        console.log("Given string is not anagrams ");}
    
}
anagrams('listen', 'silent')
anagrams('hello', 'world') 