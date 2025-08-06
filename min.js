let ul=document.getElementById('ul')
let request = new XMLHttpRequest()
let hi = document.getElementById('hi')
let inp = document.getElementById('inp')
let btn = document.getElementById('btn')
request.addEventListener('readystatechange',()=>{
    console.log(request.readyState);
    let getdata = JSON.parse(request.responseText)

    
    if(request.readyState == 1){
        hi.classList.remove('hidden')
    console.log(getdata);
    
    }
    
    else if(request.readyState == 4){
        hi.classList.add('hidden')
        getdata.forEach((item)=>{
            ul.innerHTML +=`
            <li class="text">
            <img src=${item.flags.png} />
            <h2 >${item.name.common} </h2>
            </li> `
        })
     }
    
})
inp.addEventListener('input', ()=>{
    let text = document.querySelectorAll('.text')
    let val = inp.value
    text.forEach((item)=>{
        if(item.lastElementChild.textContent.toLowerCase().includes(val)){
            item.classList.remove('hidden')
        }else(
            item.classList.add('hidden')
        )
    })
})





request.open('GET','https://restcountries.com/v3.1/all?fields=name,flags')
request.send()