let commentsBox=document.getElementById('rComments');
commentsBox.addEventListener('input',function(){
  let words=commentsBox.value.trim()===""?0:commentsBox.value.trim().split(/\s+/).length;
  document.getElementById('wordCount').textContent="Words: "+words+" / 200";
});
document.getElementById('regForm').addEventListener('submit',function(e){
  e.preventDefault();
  let msg=document.getElementById('regMsg'); msg.style.fontWeight="800";
  let name=document.getElementById('rName').value.trim();
  let email=document.getElementById('rEmail').value.trim();
  let phone=document.getElementById('rPhone').value.trim();
  let age=Number(document.getElementById('rAge').value);
  let dateVal=document.getElementById('rDate').value;
  let comments=commentsBox.value.trim();
  let words=comments===""?0:comments.split(/\s+/).length;
  try{
    if(name.length<3) throw new Error("Name must be at least 3 characters");
    let emailOk=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if(!emailOk) throw new Error("Email is not correct");
    let cleanPhone=phone.replace(/-/g,"");
    if(cleanPhone.length!==11||!cleanPhone.startsWith("03")) throw new Error("Phone must be 11 digits and start with 03");
    if(isNaN(age)||age<16||age>65) throw new Error("Age must be between 16 and 65");
    if(!dateVal) throw new Error("Please select shifting date");
    let selectedDate=new Date(dateVal);
    let today=new Date(); today.setHours(0,0,0,0);
    if(selectedDate<today) throw new Error("Date cannot be in the past");
    let gender=document.querySelector('input[name="gender"]:checked');
    if(!gender) throw new Error("Please select gender");
    let checked=document.querySelectorAll('.svc:checked');
    if(checked.length===0) throw new Error("Please select at least 1 service");
    if(words>200) throw new Error("Comments cannot be more than 200 words");
    msg.textContent="Registration done, thank you "+name; msg.style.color="green";
  }catch(err){ msg.textContent=err.message; msg.style.color="red"; }
});