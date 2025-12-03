const Sum = (x)=>{
   return function(y){
    return x * y
   }
}
console.log(Sum(5)(10));

export default Sum ;