
function Outer (){
    let count=0
    return function Inner(){
        console.log(count)
    }
}
   const fn=Outer()
   fn()

   export default Outer