const handleLoadUsers =()=> {
   fetch("https://jsonplaceholder.typicode.com/users")
   .then(res=> res.json())
   .then(data => {
    console.log(data)
    displayUsers(data)
   })
}


const displayUsers =(users) => {

    const userContainer = document.getElementById('users');
    for(const user of users){
        console.log(user)
        const li = document.createElement("li");
        li.innerText = user.name;
        userContainer.appendChild(li);


        
    }
}