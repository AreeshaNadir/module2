import supabase from './config.js'

let name = document.getElementById('name')
async function Profile(params) {
  const { data, error } = await supabase.auth.getUser()

  name.innerHTML = data.user.user_metadata.userName
  
}

Profile()


let btn = document.getElementById('btton')
btn.addEventListener('click',async function(){
    const { error } = await supabase.auth.signOut()
    if(error){
   console.log(error.message);
   
    }else{
      location.href = 'index.html'
    }
})