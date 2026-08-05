// ==========================
// PLAYER DATA
// ==========================

let player = {

    name:"",
    clan:"",
    personality:"",
    emotion:"neutral",

    humanity:5,
    hunger:0,
    willpower:3,

    health:10,

    disciplines:[]

};



// ==========================
// NPC DATA
// ==========================

let characters = {

    Adrian:{
        name:"Adrian Vale",
        relationship:0
    },

    Elena:{
        name:"Elena Cross",
        relationship:0
    },

    Marcus:{
        name:"Marcus Thorn",
        relationship:0
    }

};



// ==========================
// GAME STATE
// ==========================

let currentScene=[];
let currentLine=0;
let currentChapter=1;

let enemy=null;



// ==========================
// ENEMY
// ==========================

let enemies = {

    rogueVampire: {

        name:"Victor Ashford",

        health:15,

        damage:2,

        description:
        "A former ally of Adrian. He believes new vampires are mistakes."

    }

};



// ==========================
// CHARACTER SETUP
// ==========================

function setupCharacter(){

    player.disciplines=[];


    if(player.clan==="Brujah"){

        player.disciplines.push(
            "Potence",
            "Celerity"
        );

    }


    if(player.clan==="Ventrue"){

        player.disciplines.push(
            "Dominate",
            "Presence"
        );

    }


    if(player.clan==="Toreador"){

        player.disciplines.push(
            "Presence",
            "Auspex"
        );

    }


    if(player.clan==="Nosferatu"){

        player.disciplines.push(
            "Obfuscate",
            "Animalism"
        );

    }


    applyPersonality();

}



// ==========================
// PERSONALITY
// ==========================

function applyPersonality(){


    if(player.personality==="Compassionate"){

        player.humanity=7;

    }


    if(player.personality==="Ambitious"){

        player.humanity=4;
        player.willpower=5;

    }


    if(player.personality==="Brave"){

        player.willpower=5;

    }


    if(player.personality==="Cautious"){

        player.willpower=4;

    }


}



// ==========================
// CHAPTER 1
// ==========================

let chapter1=[


{
speaker:"Narrator",
text:"You wake up in darkness, {name}."
},


{
speaker:"Adrian Vale",
text:"Open your eyes."
},


{
speaker:"Adrian Vale",
text:"Your old life is over."
},


{
speaker:"Adrian Vale",
text:"You are a vampire now."
},


{
speaker:"Narrator",
text:"A hunger awakens inside you."
},


{
speaker:"Adrian Vale",
text:"The Beast will always be with you."
},


{
speaker:"Elena Cross",
text:"You are still a person. Do not forget that."
},


{
speaker:"Adrian Vale",
text:"Tonight you decide what kind of creature you become."
}


];



// ==========================
// START GAME
// ==========================

function startGame(){


    player.name =
    document.getElementById("nameInput").value;


    if(player.name===""){

        player.name="Unknown";

    }


    player.clan =
    document.getElementById("clanChoice").value;


    player.personality =
    document.getElementById("personalityChoice").value;



    setupCharacter();


    currentScene=chapter1;

    currentLine=0;


    updateStats();

    showText();


}



// ==========================
// TEXT SYSTEM
// ==========================

function showText(){


    if(currentLine < currentScene.length){


        let scene=currentScene[currentLine];


        let text =
        scene.text.replace("{name}",player.name);



        document.getElementById("textbox").innerHTML =

        "<strong>"+
        scene.speaker+
        "</strong><br><br>"+

        text+

        "<br><br>"+

        "<button onclick='nextText()'>Continue</button>";



    }

    else{


        personalityChoice();


    }


}



function nextText(){

    currentLine++;

    showText();

}

// ==========================
// FIRST DECISION
// ==========================

function personalityChoice(){

    let options="";

    if(player.clan==="Brujah"){
        options += `
        <button onclick="dialogChoice('anger')">
        "I will break anyone who controls me."
        </button><br><br>`;
    }

    if(player.clan==="Ventrue"){
        options += `
        <button onclick="dialogChoice('power')">
        "This power belongs to someone who can control it."
        </button><br><br>`;
    }

    if(player.clan==="Toreador"){
        options += `
        <button onclick="dialogChoice('humanity')">
        "I refuse to lose myself."
        </button><br><br>`;
    }

    if(player.clan==="Nosferatu"){
        options += `
        <button onclick="dialogChoice('truth')">
        "Tell me what you are hiding."
        </button><br><br>`;
    }

    if(player.personality==="Brave"){
        options += `
        <button onclick="dialogChoice('brave')">
        "I am not afraid."
        </button><br><br>`;
    }

    if(player.personality==="Cautious"){
        options += `
        <button onclick="dialogChoice('question')">
        "I need answers before acting."
        </button><br><br>`;
    }

    if(player.personality==="Ambitious"){
        options += `
        <button onclick="dialogChoice('ambition')">
        "How much power can I gain?"
        </button><br><br>`;
    }

    if(player.personality==="Compassionate"){
        options += `
        <button onclick="dialogChoice('kind')">
        "There must still be something human inside me."
        </button>`;
    }

    document.getElementById("textbox").innerHTML = `
        <strong>Adrian Vale</strong>
        <br><br>
        "You are no longer human. Decide what remains."
        <br><br>
        ${options}
    `;

}



// ==========================
// DIALOG RESULT
// ==========================

function dialogChoice(type){

    switch(type){

        case "anger":
            player.emotion="anger";
            player.willpower++;
            player.humanity--;
            characters.Marcus.relationship++;
            break;

        case "power":
            player.emotion="pride";
            player.willpower+=2;
            player.humanity--;
            characters.Marcus.relationship++;
            break;

        case "humanity":
            player.emotion="compassion";
            player.humanity++;
            characters.Elena.relationship++;
            break;

        case "truth":
            player.emotion="curiosity";
            player.willpower++;
            characters.Adrian.relationship++;
            break;

        case "brave":
            player.emotion="courage";
            player.willpower++;
            break;

        case "question":
            player.emotion="fear";
            player.willpower++;
            characters.Adrian.relationship++;
            break;

        case "ambition":
            player.emotion="ambition";
            player.humanity--;
            player.willpower++;
            characters.Marcus.relationship++;
            break;

        case "kind":
            player.emotion="hope";
            player.humanity+=2;
            characters.Elena.relationship++;
            break;
    }

    updateStats();

    document.getElementById("textbox").innerHTML = `
        <strong>Reaction</strong>
        <br><br>
        Your choice changes how others see you.
        <br><br>
        <button onclick="hungerChoice()">
        Continue
        </button>
    `;

}



// ==========================
// HUNGER
// ==========================

function hungerChoice(){

    document.getElementById("textbox").innerHTML = `

        <strong>The Beast</strong>

        <br><br>

        The hunger grows inside you.

        <br><br>

        Will you control it?

        <br><br>

        <button onclick="resistHunger()">
        Resist
        </button>

        <button onclick="embraceHunger()">
        Feed
        </button>

    `;

}



function resistHunger(){

    player.willpower++;
    player.humanity++;

    updateStats();
    checkCondition();

    startCombat();

}



function embraceHunger(){

    player.hunger++;
    player.humanity--;

    updateStats();
    checkCondition();

    startCombat();

}



// ==========================
// COMBAT
// ==========================

function startCombat(){

    if(enemy===null){

        enemy={

            name:enemies.rogueVampire.name,
            health:enemies.rogueVampire.health,
            damage:enemies.rogueVampire.damage,
            stunned:false

        };

    }

    showCombat();

}



function showCombat(){

    document.getElementById("textbox").innerHTML=`

        <strong>${enemy.name}</strong>

        <br><br>

        Enemy Health: ${enemy.health}

        <br><br>

        Your Health: ${player.health}

        <br><br>

        <button onclick="attack()">
        Attack
        </button>

        <button onclick="useDiscipline()">
        Use Discipline
        </button>

    `;

}



// ==========================
// ATTACK
// ==========================

function attack(){

    let damage=Math.floor(Math.random()*4)+1;

    if(player.hunger>=3){
        damage+=2;
    }

    if(player.disciplines.includes("Potence")){
        damage+=2;
    }

    enemy.health-=damage;

    if(enemy.health<=0){

        victory();
        return;

    }

    enemyAttack();

}



// ==========================
// DISCIPLINES
// ==========================

function useDiscipline(){

    if(player.willpower<=0){

        document.getElementById("textbox").innerHTML=
        "You are too exhausted to use your abilities.";

        return;

    }

    player.willpower--;

    switch(player.clan){

        case "Brujah":
            enemy.health-=5;
            break;

        case "Ventrue":
            enemy.health-=4;
            enemy.stunned=true;
            characters.Marcus.relationship++;
            break;

        case "Toreador":
            player.health+=2;
            enemy.health-=3;
            characters.Elena.relationship++;
            break;

        case "Nosferatu":
            escapeCombat();
            return;

    }

    updateStats();

    if(enemy.health<=0){

        victory();
        return;

    }

    enemyAttack();

}



// ==========================
// ENEMY TURN
// ==========================

function enemyAttack(){

    if(enemy.stunned){

        enemy.stunned=false;

        showCombat();
        return;

    }

    let damage=enemy.damage;

    if(player.disciplines.includes("Celerity")){

        if(Math.random()>0.7){
            damage=0;
        }

    }

    player.health-=damage;

    updateStats();

    if(player.health<=0){

        death("The vampire destroyed you.");

    }
    else{

        showCombat();

    }

}

// ==========================
// CONDITIONS
// ==========================

function checkCondition(){

    if(player.hunger>=5){

        death("The Beast consumed you.");
        return;

    }

    if(player.humanity<=0){

        death("You lost your humanity.");
        return;

    }

}



// ==========================
// ESCAPE
// ==========================

function escapeCombat(){

    player.willpower--;

    updateStats();

    victory();

}



// ==========================
// VICTORY
// ==========================

function victory(){

    enemy=null;

    updateStats();

    let text="";

    if(player.humanity>=7){

        text=`
        <strong>You survived.</strong>

        <br><br>

        Victor Ashford falls to the ground.

        <br><br>

        Elena watches you with relief.

        <br><br>

        "You still have your humanity."

        <br><br>

        <button onclick="chapter2()">
        Continue
        </button>
        `;

    }

    else if(player.hunger>=3){

        text=`
        <strong>You survived.</strong>

        <br><br>

        Victor dies beneath your claws.

        <br><br>

        Adrian smiles.

        <br><br>

        "The Beast is becoming stronger."

        <br><br>

        <button onclick="chapter2()">
        Continue
        </button>
        `;

    }

    else{

        text=`
        <strong>You survived.</strong>

        <br><br>

        Victor Ashford is defeated.

        <br><br>

        Your future has only begun.

        <br><br>

        <button onclick="chapter2()">
        Continue
        </button>
        `;

    }

    document.getElementById("textbox").innerHTML=text;

}



// ==========================
// CHAPTER 2
// ==========================

function chapter2(){

    document.getElementById("textbox").innerHTML=`

    <strong>Chapter II</strong>

    <br><br>

    Adrian looks at the corpse.

    <br><br>

    "Your first night isn't over."

    <br><br>

    "The Prince wishes to meet you."

    <br><br>

    "From this moment on...

    every choice will decide your fate."

    <br><br>

    <strong>To Be Continued...</strong>

    `;

}



// ==========================
// DEATH
// ==========================

function death(reason){

    enemy=null;

    document.getElementById("textbox").innerHTML=`

    <strong>Death</strong>

    <br><br>

    ${reason}

    <br><br>

    <button onclick="restartGame()">
    Restart
    </button>

    `;

}



// ==========================
// STATS
// ==========================

function updateStats(){

    document.getElementById("stats").innerHTML=

    "Name: "+player.name+
    "<br>"+
    "Clan: "+player.clan+
    "<br>"+
    "Humanity: "+player.humanity+
    "<br>"+
    "Hunger: "+player.hunger+
    "<br>"+
    "Willpower: "+player.willpower+
    "<br>"+
    "Health: "+player.health+
    "<br>"+
    "Emotion: "+player.emotion+
    "<br>"+
    "Disciplines: "+player.disciplines.join(", ")+
    "<br><br>"+

    "<strong>Relationships</strong>"+
    "<br>"+

    "Adrian: "+characters.Adrian.relationship+
    "<br>"+
    "Elena: "+characters.Elena.relationship+
    "<br>"+
    "Marcus: "+characters.Marcus.relationship;

}



// ==========================
// RESTART
// ==========================

function restartGame(){

    location.reload();

}