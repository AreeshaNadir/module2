import supabase from './config.js'

let userName = document.getElementById('name')
let email = document.getElementById('exampleInputEmail1')
let password = document.getElementById('exampleInputPassword1')
let signupForm = document.getElementById('myForm')

async function register(e){
  e.preventDefault()
  console.log(email.value , password.value);
  if(!email.value){ 
    alert('plz fill your email');
    
    return
  }
// supabase code 
  try {
    const { data, error } = await supabase.auth.signUp({ //supabase signup 
  email: email.value,
  password: password.value,
  options:{
    data:{
        userName :userName.value //option value 
    }
  }
})

if(data){
    console.log('user ka data----->',data);
    location.href = 'profile.html' //agar chljye to profile kholdo 
    email.value = ''
    password.value = ''
    
}
  } catch (error) {
    console.log(error); //wrna error dedo 
     
  }
  
}
signupForm && signupForm.addEventListener('submit',register) 






// ----------------------profile------------------------

// let name = document.getElementById('name')

// async function Profile() {
//   const { data, error } = await supabase.auth.getUser()
//   if (error || !data.user) {
//     location.href = 'login.html'
//     return
//   }
//   name.innerHTML = data.user.user_metadata.userName || data.user.email
// }

// Profile()

// // Logout button
// let logoutBtn = document.getElementById('logoutBtn')
// logoutBtn.addEventListener('click', async function() {
//   const { error } = await supabase.auth.signOut()
//   if (error) {
//     console.log(error.message)
//   } else {
//     location.href = 'index.html'
//   }
// })

