let total=0;
function addItem(name,price){
 const li=document.createElement('li');
 li.textContent=`${name} - $${price}`;
 document.getElementById('cartItems').appendChild(li);
 total+=price;
 document.getElementById('total').textContent=total;
}