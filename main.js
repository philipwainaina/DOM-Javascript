// const items = document.querySelectorAll('.item');

// items.forEach((item) => 
// console.log(item)); 

//const ul = document.querySelector('.items');

//ul.remove();
//ul.lastElementChild.remove();
// ul.firstElementChild.textContent='Hello World';
// ul.children[1].innerHTML='<h1>Brad white</h1>';
// ul.lastElementChild.innerText='Phil';

// const bt = document.querySelector('.btn');
// bt.style.background='red'; 


//Event Listener
// const bt = document.querySelector('.btn');   
// bt.addEventListener('click', (e) => {
//     e.preventDefault();
//     document.querySelector('#my-form').style.background='#ccc';
//     document.querySelector('body').classList.add('bg-dark');
//     document.querySelector('.btn').style.background='red';
//     document.querySelector('#name').style.background='blue';
//     document.querySelector('#email').style.background='blue';
// });

//WORKING ON THE FORM AND SUBMITING TO THE PAGE

const myForm =document.querySelector('#my-form');
const Name =document.querySelector('#name');
const Email =document.querySelector('#email');
const userList =document.querySelector('#users');
const msg =document.querySelector('.msg');

//Event Listener Followed with Variable Then Function
myForm.addEventListener('submit', onSubmit);
function onSubmit(e){
    e.preventDefault();
//Do Form Validation With If....Else 
if(Name.value==='' || Email.value===''){
    msg.innerHTML='Please fill all the field';
    msg.classList.add('error');
    setTimeout(()=>msg.remove(),3000);
}else{
    const li=document.createElement('li');
    li.appendChild(document.createTextNode
        (`${Name.value} : ${Email.value}`));
        userList.appendChild(li);

//Clear the Fields 
Name.value='';
Email.value='';

    
}  

}

