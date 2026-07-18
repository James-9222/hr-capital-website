document.getElementById('year').textContent=new Date().getFullYear();
const menu=document.getElementById('menu'),nav=document.getElementById('nav');
menu.onclick=()=>nav.classList.toggle('open');
document.getElementById('leadForm').onsubmit=(e)=>{
e.preventDefault();
const msg=`Hai HR Capital, saya ingin membuat semakan kelayakan.

Nama: ${name.value}
No. telefon: ${phone.value}
Jenis pembiayaan: ${type.value}
Pendapatan bulanan: RM${income.value}
Jumlah diperlukan: RM${amount.value}`;
window.open(`https://wa.me/601119921219?text=${encodeURIComponent(msg)}`,'_blank');
};