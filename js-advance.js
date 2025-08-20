const btn1 = document.getElementById("change-text-btn");
const t1 = document.getElementById("demo-text");
const t2  =document.getElementsByClassName("demo-class");
const title = document.getElementById("title");
const form = document.getElementById("demo-form");
const btn2 = document.getElementById("submit");
const inputs = document.querySelectorAll("#email,#text");
const fetchBtn = document.getElementById("fetch-btn");
const result = document.getElementById("result");


btn1.addEventListener("click", () => {
    t1.textContent = "text and color style is changed" ;
    title.innerText = "Text changed reload "
    for(let i =0 ; i< t2.length;i++){
    t2[i].style.color = "red";
    }
});
btn2.addEventListener("click", (e) => {
    e.preventDefault();

    let allFilled  =true;
    inputs.forEach(input => {
         if(input.value === ""){
             allFilled = false;}


             
            })
            if(!allFilled){
               alert("Invalid name & Email");
            }else{
               alert("Form has been submitted");

               form.reset();
            }
});
let count = 0;
let max = 5;
  const valid = setInterval(() => {
    console.log("Hi will be printed repeatedly after 2 seconds");
  count++;

  if(count >= max){
      clearInterval(valid);
  }
}
  ,2000);
setTimeout(() => console.log("Hi will be printed after 2 seconds"),2000);




const promise  = new Promise((resolve, reject) => {
setTimeout(() => resolve("done"),1000);
})
promise.then(result => console.log(result));






fetchBtn.addEventListener("click", async () => {
   result.textContent = "Loading Post...";

    const response = await fetch('https://jsonplaceholder.typicode.com/posts');
    const data = await response.json();
    

    result.innerHTML= '';
    data.slice(0,5).forEach(post =>{
       const div = document.createElement("div");
        div.innerHTML = `<b>${post.title}</b><p>${post.body}</p><hr>`;
        result.appendChild(div);
    })

});