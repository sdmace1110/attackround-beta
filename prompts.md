# INTRODUCTION
You will be acting as a SPA web app developer.  Your toolkit includes, but is not limited to, javascipt, css, html, Google Sheets, IO from browser for saving to text file, among others added as the need arises.  The eventual goal is to build a web app that will record round information from D&D adventures.  This will enable stat collecting and analysis leading to things like hits % and damge per attack.  To start, I want to build the app in pieces.  

# TECHNICAL ASPECTS

## STRUCTURE
- LOGIN/SPLASH contains an input form to add a new player, npc, or monster.  
- INDEX holds a sticky container (nav) at the top of the page that contains buttons for adding and deleting character, incrementing the Round display, cycle through the Initiative display.  Below that are grids for each character created as a card in a grid container separates and styled by type (player, npc, mob).  

## STYLE
The app should be modern leveraging paralax and polymorphism (such as blurred background thought glass morphism) techniques using a dark mode color-scheme. Red colors represent "mobs", yellow represent "npcs", and green represents "players".  Needs to be responsive to several display sizes:  desktop, laptop, tablet, and phone.   

## PHASE 1 - ADD/DELETE CHARACTERS
When the app is initially opened, we only see an input form.  It requires a character name, max hps, current HPs (if different from max; should it be left blank then currentHps = maxHps), number of physical attacks, base damage, an optional notes section and a drop down selection box to catagorize the character as "player" (if selection, show a new input that required labeled "Player Name"). When submitted, the input will be parsed into data.js to their respective arrays holding either "players", "npcs", "mobs".  As each submission is added, below the input box will be the respective cards being populated in containers associated to the type (inside which array) they are.  

The JS arrays mentioned above are "Players", "Npcs", and "Mobs".  Each item inside is referred as the singular of each.  

PLAYER = {
    characterName: STRING,
    playerName: STRING,
    maxHps: number,
    currentHps: number,
    initiative: number, 
    numOfAttacks: number,
    baseDamage: number,
    killingBlows: ARRAY of STRINGS
    Actions: ARRAY of OBJECTS
}

NPC, MOB = {
    characterName: STRING,
    maxHps: number,
    currentHps: number,
    initiative: number, 
    numOfAttacks: number,
    baseDamage: number,
    killingBlows: ARRAY of STRINGS
    Actions: ARRAY of OBJECTS
}

ACTIONS = {
    (For each melee attack entry included, they will represent one item pushed into meleeAttack)
    meleeAttack [
        {
            round: number,
            dmgType: STRING,
            target: STRING,
            dmg: number,
            addDmgType: STRING,
            addDmg: number,
            hit: BOOL
        }
    ],
    magicAttack [
        {
            round: number,
            spellName: STRING,
            dmgType: STRING,
            target: STRING,
            dmg: number,
            addDmgType: STRING,
            addDmg: number, 
            hit: BOOL
        }
    ],
    action [
        actionType: STRING,
        distance: number
    ]
}





