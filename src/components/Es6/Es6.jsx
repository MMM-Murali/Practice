import Hoist from "../React_concepts/Hoisting";
import Outer from "../React_concepts/Clouser";



// spread operator with total length 
const Es6 = () => {

  const a = [11,22,33,44,55,66,77];
  const b = [1,2,3,4,5,6,7];
  const c = ["...spread Operator"];
  const combain = [...a, ...b, ...c];

  console.log(combain, combain.length);

//   rest operator with template literels 
  const sample=[2,4,6,8,10,12,14,16,18]
  const[odd,...number]=sample
  console.log(odd)
  console.log(number)

let f = ['Welcome To :'];
  let d = [1];

  function welcome(...rest) {
    let [first, second, last] = rest;
    return `${first} ${second + last}`;
  }

  console.log(welcome(...f, 2025, ...d));
// template literels with showing objects
  function students() {
    let person = {
      name: "sunil",
      grade: 12,
      location: "Blr"
    };

    let person2 = {
      name: "Chahal",
      grade: 11,
      location: "Blr"
    };

    return `Students: ${JSON.stringify(person)} ${JSON.stringify(person2)}`;
  }

  console.log(students());
  const sum=()=>{
    let data1=25
    let data2=26
    console.log(data1+data2)
    
  }
  sum()





};

<>
<Hoist/>
<Outer/>
</>

export default Es6;
 