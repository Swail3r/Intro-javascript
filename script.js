const button = document.querySelector('button');
const heading = document.querySelector('h1');

const moodParagraph = document.querySelector('#Mood'); // selects the paragraph with the id of "Mood" and assigns it to the variable moodParagraph

// 1. takes the button and waits for a prompt using event listener
button.addEventListener("click",function(){ 
// 2.  Waiting on the prompt to  be triggered using '"click"
// 3. When the prompt is triggered, a nam iil be asked.
    const name = prompt('What is your name?');
    const mood = prompt('How are you feeling today?'); // Asks the user how they are feeling and assigns the answer to the variable mood
 //4. The heading with change due to the textContent
    heading.textContent = `Hi, ${name}`;
// 5. The mood paragraph will change due to the textContent
    moodPara.textContent = `You are feeling ${mood} today.`; 

    button.textContent = "Thats wassup"; // shows what will show up after information has been filled in the button will change name to "Thats wassup"

// console.log allows us to see the output in the console via inspect
    console.log("The button has been clicked")
    console.log(`The user's name is ${name} and they are feeling ${mood} today.`) // Combines the name and mood into one sentence in the console
})



