
import supabase from './config.js'

let lemail = document.getElementById('exampleInputEmail')
let lpassword = document.getElementById('exampleInputPassword')
let LoginForm = document.getElementById('loginForm')


async function login (e){
  e.preventDefault() //to stop refresh page 
  console.log(lemail.value,lpassword.value);
  try{
    const { data, error } = await supabase.auth.signInWithPassword({ //supabase for login
  email: lemail.value,
  password: lpassword.value,
})
if(data){
  console.log(data);
  location.href = 'posts.html' 
  
}

  }catch(err){
    console.log(err);
    
  }
}

 LoginForm && LoginForm.addEventListener('submit',login)

