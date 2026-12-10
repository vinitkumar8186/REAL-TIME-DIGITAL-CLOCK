            //OR

// const clock = document.getElementById('clock')
// const clock = document.querySelector('#clock')

//  setInterval(function(){
//     let date = new Date();
//     clock.innerHTML = date.toLocaleTimeString();
//  },1000)
                 //OR
// const clock = document.getElementById('clock');

// setInterval(function() {
//     let date = new Date();
//     clock.innerHTML = date.toLocaleTimeString();
// }, 1000);
  
                 //OR

const clock = document.getElementById('clock');

console.log("JavaScript is connected!");
console.log(clock);

setInterval(function() {
    let date = new Date();
    console.log(date.toLocaleTimeString());
    clock.innerHTML = date.toLocaleTimeString();
}, 1000);
