const letters='abcdefghijklmnopqrstuvwxyz';
let theDraw=document.querySelector('.hangman-draw')
let lettersArray=Array.from(letters)

let lettersContainer=document.querySelector('.letters')
lettersArray.forEach(letter=>{
    let span=document.createElement('span')
    let theLetter=document.createTextNode(letter)
    span.appendChild(theLetter)
    span.className='letter-box'
    lettersContainer.appendChild(span)
})
const words={
    programming:['php','javascript','go','scala','fortran','mysql','python'],
    movies:['Prestige','Inception','Parasite','Interstellar','Whiplash','Memento','Coco','UP'],
    people:['Albert Einstein','Hithcock','Alexander','Cleopatra','Mahatma Ghandi'],
    countries:['Syria','Palestine','Yemen','Egypt','Bahrain','Qatar']
}
let allkeys=Object.keys(words)

let randomPropNumber=Math.floor(Math.random()*allkeys.length)
let randomPropName=allkeys[randomPropNumber]
let randomPropValue=words[randomPropName]
let randomValueNumber=Math.floor(Math.random()*randomPropValue.length)
let randomValueValue=randomPropValue[randomValueNumber]
document.querySelector('.game-info .category span').innerHTML=randomPropName+'  '+randomValueValue
let lettersGuessContainer=document.querySelector(".letters-guess")
let lettersAndSpace=Array.from(randomValueValue)


lettersAndSpace.forEach(letter=>{
    let emptySpan=document.createElement('span')
    if(letter===" "){
        emptySpan.className='with-space';
    }
    // Append Span To The Letters Guess Container
    lettersGuessContainer.appendChild(emptySpan)

})
// Select Guess Spans
let guessSpans=document.querySelectorAll('.letters-guess span')

// Set Wrong Attempts
let WrongAttempts=0;

// Select The Draw Element
// let theDraw=document.querySelector('hangman-draw')
document.addEventListener('click',(e)=>{
    // Set The Chose Status

    let theStatus=false
    if(e.target.className==='letter-box'){
        e.target.classList.add('clicked')}

        let theClickedLetter=e.target.innerHTML.toLowerCase();
        let theChoseWord=Array.from(randomValueValue.toLowerCase())
        theChoseWord.forEach((wordLetter, wordindex) => {
    //  If The Clicked Letter Equal To One Of The Chosen Word Letter       
    if (theClickedLetter == wordLetter) {

        // Set Status To Correct
        theStatus=true
        // Loop On All Guess Spans
        guessSpans.forEach((span,spanIndex)=>{

            if(wordindex===spanIndex){
                span.innerHTML=theClickedLetter

            }



        })
    }
    
});
console.log(theStatus)
if(theStatus!==true){
    WrongAttempts++;
    console.log(WrongAttempts)

    theDraw.classList.add(`wrong-${WrongAttempts}`)
    document.getElementById('fail').play()
    if(WrongAttempts==8){
        
        lettersContainer.classList.add('finished')
        endGame()
        
    }
}
    
})

function endGame(){
    let div=document.createElement('div')
    let divText=document.createTextNode(`Game Over, The Word Is ${randomPropValue}`)
    div.appendChild(divText)
    div.classList='popup';
    document.body.appendChild(div)
}



