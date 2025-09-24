import { languages,options } from "./data.js";
const main=document.querySelector('.app')
const fromContainer=document.querySelector('.fromContainer')
const toContainer=document.querySelector('.toContainer')
const fromInput=document.querySelector('.from-input');
const fromLanguage=document.querySelector('.from-language')
const toLanguage=document.querySelector('.to-language');
const translation=document.querySelector('.translation');
const translate=document.querySelector('.translate');
const reverseBtn=document.querySelector('.fa-solid.fa-arrow-right-arrow-left');
const flag1=document.getElementById('flag1');
const flag2=document.getElementById('flag2');
const fromOptions=document.querySelector('.from-ul');
const toOptions=document.querySelector('.to-ul');
const searchInputs=document.querySelectorAll('.search');
const voiceIcon=document.querySelector('.fa-solid.fa-volume-high');
const copyIcon=document.querySelector('.fa-solid.fa-copy')

let lang='fr-FR'
let sentence;
let from="en";
let to="fr";
let filteredOPtions=options;
let voices = [];

// voice speech fonctionality
function loadVoices() {
  voices = speechSynthesis.getVoices();
}
speechSynthesis.onvoiceschanged = loadVoices;
loadVoices();

// copy translated text fonctionality Desktop
copyIcon.addEventListener('click', async()=>{
  await navigator.clipboard.writeText(translation.textContent)
})
// copy translated text fonctionality Mobile 
copyIcon.addEventListener('touchstart', async(e)=>{
  e.preventDefault()
  await navigator.clipboard.writeText(translation.textContent)
},{passive:false})

const border=(e)=>{
 const rect1=fromContainer.getBoundingClientRect()
 const rect2=toContainer.getBoundingClientRect()
 const condition=e.clientX>=rect1.right&&e.clientX<=rect2.left
 if(condition){
  fromOptions.style.display='none'
  toOptions.style.display='none'
  fromLanguage.style.display='flex'
  toLanguage.style.display='flex'
 }
  else{
    return
  }
}

const fetch= async()=>{
  sentence=fromInput.value
  fromLanguage.style.display='flex'
  fromLanguage.style.display='flex'
  toOptions.style.display='none'
  if(!sentence)return
  const apiUrl=`https://api.mymemory.translated.net/get?q=${sentence}&langpair=${from}|${to}`
  try {
       const {data}=await axios.get(apiUrl)
       translation.textContent=data.responseData.translatedText;
  } 
  catch (error) {
    console.log('error')    
 }

 } 
const swap=()=>{
    const htmlContainer=flag1.innerHTML;
    const langContainer=from;
    const InputContainer=fromInput.value;
    //swap content
    flag1.innerHTML=flag2.innerHTML;
    flag2.innerHTML=htmlContainer;
    fromInput.value=translation.textContent;
    translation.textContent=InputContainer;
    //swap language
    from=to;
    to=langContainer;  
}

const populate=(liContainer)=>{
    const Class=(liContainer==fromOptions)?'list1':'list2'
    const allLists=document.querySelectorAll('.'+Class)
    allLists?.forEach((list)=>list.remove())
    filteredOPtions.map((option)=>{
    const li= document.createElement('li')
    li.innerHTML=option
    li.setAttribute('value',`${option}`)
    li.classList.add(Class)
    //Desktop
    li.addEventListener('click',change)

    if(liContainer.style.display==='block'){
        liContainer.appendChild(li)
     }
   })
}

const displayfrom=()=>{
  
   
      fromLanguage.style.display=fromLanguage.style.display==='flex'?'none':'flex'
      fromOptions.style.display=fromOptions.style.display==='none'?'block':'none'
      searchInputs.forEach(searchInput=>searchInput.value='')
      populate(fromOptions)
}

const displayto=()=>{
   
    toLanguage.style.display=toLanguage.style.display==='flex'?'none':'flex'
    toOptions.style.display=toOptions.style.display==='none'?'block':'none'
    searchInputs.forEach(searchInput=>searchInput.value='')
    populate(toOptions)
}

const filter=(event,liContainer)=>{
    let searchQuery=event.target.value
    const regex=new RegExp(searchQuery,'i')

    filteredOPtions=options.filter((option)=>{
      return regex.test(option)
    })
    populate(liContainer)
}

const change=(event)=>{
    const property=event.target.getAttribute('value');
    const Class=event.target.getAttribute('class')
    const {[property]:object}=languages;
    const newContent=`<div class="from">${object.native}</div>
                      <div class="from-flag">${object.img}</div>`;
    if(Class=='list1'){
       flag1.innerHTML=newContent;
       from=object.code;
       fromOptions.style.display='none'
       fromLanguage.style.display='flex'
    }
    else if(Class=='list2'){
      flag2.innerHTML=newContent;
      to=object.code;
      toOptions.style.display='none'
      toLanguage.style.display='flex'
      lang=object.lang
    }
}

const outLoud= async()=>{

const utterance = new SpeechSynthesisUtterance(translation.textContent);
utterance.voice = voices.find((v) => v.lang === lang); 
speechSynthesis.speak(utterance);

}

//Desktop
translate.addEventListener('click',fetch)
reverseBtn.addEventListener('click',swap)
flag1.addEventListener('click',displayfrom)
flag2.addEventListener('click',displayto)

//Mobile
translate.addEventListener('touchstart',(e)=>{
  e.preventDefault()
  fetch()
},{passive:false})

reverseBtn.addEventListener('touchstart',(e)=>{
   e.preventDefault()
   swap()
},{passive:false})

flag1.addEventListener('touchstart',(e)=>{
   e.preventDefault()
   displayfrom()
},{passive:false})

flag2.addEventListener('touchstart',(e)=>{
  e.preventDefault()
  displayto()
},{passive:false})

searchInputs.forEach((searchInput)=>searchInput.addEventListener('input',(event)=>{filter(event,event.target.parentElement.parentElement)}))

//Desktop
voiceIcon.addEventListener('click',outLoud)

//Mobile
voiceIcon.addEventListener('touchstart',(e)=>{
   e.preventDefault()
   outLoud()
},{passive:false})

main.addEventListener('click',border)

