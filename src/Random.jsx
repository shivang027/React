function Random(){
  let randomNumber = Math.floor(Math.random() * 100) + 1;
  let name ="Shivang Yadav"
  return <p>The Random number is {randomNumber}. and my name is {name}</p>
}

export default Random;