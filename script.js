const form = document.getElementById('studentForm');
const message = document.getElementById('message');
const userdata = document.getElementById('userdata');

form.addEventListener('submit',async(e)=>{

    e.preventDefault();
    const name = document.getElementById('name').value;
    const email = document.getElementById('email').value;
    const age = document.getElementById('age').value;
    const college = document.getElementById('college').value;

    try{
        const response =await fetch("/addstudent",{
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({name,email,age,college})
        });
        const result = await response.json();

        alert("✓ Successfully stored in database");
        console.log("Student Data Saved:", result);
    
        userdata.innerHTML = ``;
    form.reset();
}catch(err){
    alert("✗ Error storing data in database");
    console.error("Error:", err);
}
});