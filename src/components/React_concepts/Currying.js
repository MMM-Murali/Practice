const Sum = (x)=>{
   return function(y){
    return x * y
   }
} 
console.log(Sum(56)(15));

export default Sum ;