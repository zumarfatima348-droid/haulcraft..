let planner = [];
function getFiltered(){
  let q = document.getElementById('search').value.trim().toLowerCase();
  let cat = document.getElementById('filter').value;
  let sort = document.getElementById('sort').value;
  let list = catalogue.filter(item=>{
    let nameOk = item.name.toLowerCase().includes(q);
    let catOk = cat==="All" || item.category===cat;
    return nameOk && catOk;
  });
  if(sort==="low") list.sort((a,b)=>a.price-b.price);
  if(sort==="high") list.sort((a,b)=>b.price-a.price);
  return list;
}
function showData(){
  let list = getFiltered();
  let box = document.getElementById('plannerCards');
  if(list.length===0){ box.innerHTML="<p>No truck found</p>"; return; }
  box.innerHTML="";
  list.forEach(item=>{
    let found = planner.find(p=>p.id===item.id);
    let qty = found ? found.qty : 0;
    let maxAllow = Math.min(item.capacity, maxQtyRule);
    box.innerHTML+=`<div class="card"><img src="${item.img}" onerror="this.src='https://picsum.photos/seed/truck${item.id}/800/400'"><div class="in"><span class="badge">${item.category}</span><h3>${item.name}</h3><p>${item.desc}</p><p class="price">PKR ${item.price}</p><p>Capacity: ${item.capacity} | Max: ${maxAllow}</p><div style="display:flex;gap:10px;align-items:center"><button class="qtyBtn" onclick="changeQty(${item.id},-1)">-</button><b>${qty}</b><button class="qtyBtn" onclick="changeQty(${item.id},1)">+</button></div></div></div>`;
  });
}
function changeQty(id,delta){
  let item = catalogue.find(i=>i.id===id);
  let maxAllow = Math.min(item.capacity, maxQtyRule);
  let found = planner.find(p=>p.id===id);
  if(!found){
    if(delta>0) planner.push({id:id,qty:1,price:item.price,name:item.name});
  }else{
    found.qty += delta;
    if(found.qty<0) found.qty=0;
    if(found.qty>maxAllow){ found.qty=maxAllow; alert("Max limit reached"); }
    if(found.qty===0) planner = planner.filter(p=>p.id!==id);
  }
  showData(); updateCart();
}
function updateCart(){
  let box=document.getElementById('cartList');
  if(planner.length===0){ box.innerHTML="Planner is empty"; }
  else{
    box.innerHTML="";
    planner.forEach(p=>{ box.innerHTML+=`<p>${p.name} x ${p.qty} = PKR ${(p.price*p.qty).toFixed(2)}</p>`; });
  }
  let subtotal=0;
  planner.forEach(p=>{ subtotal+=p.price*p.qty; });
  let discount=0;
  if(planner.length>=3) discount = subtotal * discountRate / 100;
  let service = planner.length>0 ? serviceCharge : 0;
  let total = subtotal - discount + service;
  document.getElementById('subTotal').textContent = subtotal.toFixed(2);
  document.getElementById('discount').textContent = discount.toFixed(2);
  document.getElementById('service').textContent = service.toFixed(2);
  document.getElementById('grandTotal').textContent = total.toFixed(2);
  document.getElementById('extraRule').textContent = subtotal>=20000 ? "FREE Loading Applied!" : "";
  return total;
}
function checkBudget(){
  let msg=document.getElementById('budgetMsg');
  let b=document.getElementById('budget').value.trim();
  let total=updateCart();
  try{
    if(b==="") throw new Error("Please enter budget");
    let budget=Number(b);
    if(budget<0) throw new Error("Budget cannot be negative");
    if(total===budget){ msg.textContent="Exactly on Budget"; msg.style.color="#064e3b"; }
    else if(budget>total){ msg.textContent="Within Budget"; msg.style.color="green"; }
    else{ msg.textContent="Over Budget"; msg.style.color="red"; }
  }catch(e){ msg.textContent=e.message; msg.style.color="red"; }
}
function clearPlanner(){
  if(planner.length===0) return;
  let ok=confirm("Are you sure you want to clear planner?");
  if(ok){ planner=[]; showData(); updateCart(); document.getElementById('budgetMsg').textContent=""; }
}
function restore(){ document.getElementById('search').value=""; document.getElementById('filter').value="All"; document.getElementById('sort').value="none"; showData(); }
showData(); updateCart();