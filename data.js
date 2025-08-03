// Data structure for D&D Round Tracker
console.log("=== DATA.JS LOADED ===");

// Main data arrays
let Players = [];
let Npcs = [];
let Mobs = [];

// Game state
let gameState = {
    currentRound: 1,
    currentInitiative: 0,
    initiativeOrder: []
};

console.log("Initial data arrays created:", { Players, Npcs, Mobs });

// Character constructors
class Player {
    constructor(characterName, playerName, maxHps, currentHps, numOfAttacks, baseDamage, notes = "") {
        this.characterName = characterName;
        this.playerName = playerName;
        this.maxHps = maxHps;
        this.currentHps = currentHps || maxHps;
        this.initiative = 0;
        this.numOfAttacks = numOfAttacks;
        this.baseDamage = baseDamage;
        this.killingBlows = [];
        this.Actions = {
            meleeAttack: [],
            magicAttack: [],
            action: []
        };
        this.notes = notes;
        this.type = "player";
        
        console.log("Player created:", this);
    }
}

class Npc {
    constructor(characterName, maxHps, currentHps, numOfAttacks, baseDamage, notes = "") {
        this.characterName = characterName;
        this.maxHps = maxHps;
        this.currentHps = currentHps || maxHps;
        this.initiative = 0;
        this.numOfAttacks = numOfAttacks;
        this.baseDamage = baseDamage;
        this.killingBlows = [];
        this.Actions = {
            meleeAttack: [],
            magicAttack: [],
            action: []
        };
        this.notes = notes;
        this.type = "npc";
        
        console.log("NPC created:", this);
    }
}

class Mob {
    constructor(characterName, maxHps, currentHps, numOfAttacks, baseDamage, notes = "") {
        this.characterName = characterName;
        this.maxHps = maxHps;
        this.currentHps = currentHps || maxHps;
        this.initiative = 0;
        this.numOfAttacks = numOfAttacks;
        this.baseDamage = baseDamage;
        this.killingBlows = [];
        this.Actions = {
            meleeAttack: [],
            magicAttack: [],
            action: []
        };
        this.notes = notes;
        this.type = "mob";
        
        console.log("Mob created:", this);
    }
}

// Function to add character to appropriate array
function addCharacter(type, characterData) {
    console.log("=== ADDING CHARACTER ===");
    console.log("Type:", type);
    console.log("Character Data:", characterData);
    
    let character;
    
    switch(type) {
        case 'player':
            character = new Player(
                characterData.characterName,
                characterData.playerName,
                characterData.maxHps,
                characterData.currentHps,
                characterData.numOfAttacks,
                characterData.baseDamage,
                characterData.notes
            );
            Players.push(character);
            console.log("Added to Players array. Total players:", Players.length);
            break;
            
        case 'npc':
            character = new Npc(
                characterData.characterName,
                characterData.maxHps,
                characterData.currentHps,
                characterData.numOfAttacks,
                characterData.baseDamage,
                characterData.notes
            );
            Npcs.push(character);
            console.log("Added to NPCs array. Total NPCs:", Npcs.length);
            break;
            
        case 'mob':
            character = new Mob(
                characterData.characterName,
                characterData.maxHps,
                characterData.currentHps,
                characterData.numOfAttacks,
                characterData.baseDamage,
                characterData.notes
            );
            Mobs.push(character);
            console.log("Added to Mobs array. Total Mobs:", Mobs.length);
            break;
            
        default:
            console.error("Invalid character type:", type);
            return null;
    }
    
    console.log("Current data state:");
    console.log("Players:", Players);
    console.log("NPCs:", Npcs);
    console.log("Mobs:", Mobs);
    
    return character;
}

// Function to remove character
function removeCharacter(type, index) {
    console.log("=== REMOVING CHARACTER ===");
    console.log("Type:", type, "Index:", index);
    
    switch(type) {
        case 'player':
            if (index >= 0 && index < Players.length) {
                const removed = Players.splice(index, 1);
                console.log("Removed player:", removed[0]);
                console.log("Remaining players:", Players.length);
            }
            break;
        case 'npc':
            if (index >= 0 && index < Npcs.length) {
                const removed = Npcs.splice(index, 1);
                console.log("Removed NPC:", removed[0]);
                console.log("Remaining NPCs:", Npcs.length);
            }
            break;
        case 'mob':
            if (index >= 0 && index < Mobs.length) {
                const removed = Mobs.splice(index, 1);
                console.log("Removed mob:", removed[0]);
                console.log("Remaining mobs:", Mobs.length);
            }
            break;
    }
}

// Function to get all characters
function getAllCharacters() {
    const allCharacters = [...Players, ...Npcs, ...Mobs];
    console.log("All characters retrieved:", allCharacters.length);
    return allCharacters;
}

// Function to load characters from data.txt file
async function loadCharactersFromFile() {
    console.log("=== LOADING CHARACTERS FROM FILE ===");
    
    try {
        const response = await fetch('data.txt');
        const text = await response.text();
        console.log("File content loaded:", text);
        
        const data = JSON.parse(text);
        console.log("JSON parsed successfully:", data);
        
        return processFileData(data);
    } catch (error) {
        console.error("Error loading characters from file:", error);
        return { success: false, error: error.message };
    }
}

// Function to process JSON data and create characters
function processFileData(data) {
    console.log("=== PROCESSING FILE DATA ===");
    
    let loadedCounts = {
        players: 0,
        npcs: 0,
        mobs: 0
    };
    
    try {
        // Process players
        if (data.players && Array.isArray(data.players)) {
            console.log("Processing players:", data.players.length);
            data.players.forEach((playerData, index) => {
                console.log(`Processing player ${index + 1}:`, playerData);
                
                const character = new Player(
                    playerData.characterName,
                    playerData.playerName,
                    playerData.maxHps,
                    playerData.currentHps,
                    playerData.numOfAttacks,
                    playerData.baseDamage,
                    playerData.notes || ""
                );
                
                // Set initiative if provided
                if (playerData.initiative) {
                    character.initiative = playerData.initiative;
                }
                
                Players.push(character);
                loadedCounts.players++;
                console.log(`Player ${character.characterName} loaded successfully`);
            });
        }
        
        // Process NPCs
        if (data.npcs && Array.isArray(data.npcs)) {
            console.log("Processing NPCs:", data.npcs.length);
            data.npcs.forEach((npcData, index) => {
                console.log(`Processing NPC ${index + 1}:`, npcData);
                
                const character = new Npc(
                    npcData.characterName,
                    npcData.maxHps,
                    npcData.currentHps,
                    npcData.numOfAttacks,
                    npcData.baseDamage,
                    npcData.notes || ""
                );
                
                // Set initiative if provided
                if (npcData.initiative) {
                    character.initiative = npcData.initiative;
                }
                
                Npcs.push(character);
                loadedCounts.npcs++;
                console.log(`NPC ${character.characterName} loaded successfully`);
            });
        }
        
        // Process mobs
        if (data.mobs && Array.isArray(data.mobs)) {
            console.log("Processing mobs:", data.mobs.length);
            data.mobs.forEach((mobData, index) => {
                console.log(`Processing mob ${index + 1}:`, mobData);
                
                const character = new Mob(
                    mobData.characterName,
                    mobData.maxHps,
                    mobData.currentHps,
                    mobData.numOfAttacks,
                    mobData.baseDamage,
                    mobData.notes || ""
                );
                
                // Set initiative if provided
                if (mobData.initiative) {
                    character.initiative = mobData.initiative;
                }
                
                Mobs.push(character);
                loadedCounts.mobs++;
                console.log(`Mob ${character.characterName} loaded successfully`);
            });
        }
        
        console.log("=== FILE PROCESSING COMPLETE ===");
        console.log("Loaded counts:", loadedCounts);
        console.log("Final data state:");
        console.log("Players:", Players);
        console.log("NPCs:", Npcs);
        console.log("Mobs:", Mobs);
        
        return {
            success: true,
            counts: loadedCounts,
            totalLoaded: loadedCounts.players + loadedCounts.npcs + loadedCounts.mobs
        };
        
    } catch (error) {
        console.error("Error processing file data:", error);
        return { success: false, error: error.message };
    }
}

// Function to save current characters to data.txt format
function exportCharactersToJSON() {
    console.log("=== EXPORTING CHARACTERS TO JSON ===");
    
    const exportData = {
        players: Players.map(player => ({
            characterName: player.characterName,
            playerName: player.playerName,
            maxHps: player.maxHps,
            currentHps: player.currentHps,
            numOfAttacks: player.numOfAttacks,
            baseDamage: player.baseDamage,
            notes: player.notes,
            initiative: player.initiative
        })),
        npcs: Npcs.map(npc => ({
            characterName: npc.characterName,
            maxHps: npc.maxHps,
            currentHps: npc.currentHps,
            numOfAttacks: npc.numOfAttacks,
            baseDamage: npc.baseDamage,
            notes: npc.notes,
            initiative: npc.initiative
        })),
        mobs: Mobs.map(mob => ({
            characterName: mob.characterName,
            maxHps: mob.maxHps,
            currentHps: mob.currentHps,
            numOfAttacks: mob.numOfAttacks,
            baseDamage: mob.baseDamage,
            notes: mob.notes,
            initiative: mob.initiative
        }))
    };
    
    console.log("Export data prepared:", exportData);
    return JSON.stringify(exportData, null, 4);
}

// Function to clear all characters
function clearAllCharacters() {
    console.log("=== CLEARING ALL CHARACTERS ===");
    
    const previousCounts = {
        players: Players.length,
        npcs: Npcs.length,
        mobs: Mobs.length
    };
    
    Players.length = 0;
    Npcs.length = 0;
    Mobs.length = 0;
    
    console.log("Characters cleared. Previous counts:", previousCounts);
    console.log("Current arrays:", { Players, Npcs, Mobs });
}

// Function to download current data as JSON file
function downloadCharacterData() {
    console.log("=== DOWNLOADING CHARACTER DATA ===");
    
    const jsonData = exportCharactersToJSON();
    const blob = new Blob([jsonData], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = 'character_data.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    console.log("Character data download initiated");
}

// Export functions for global access
window.gameData = {
    Players,
    Npcs,
    Mobs,
    gameState,
    addCharacter,
    removeCharacter,
    getAllCharacters,
    loadCharactersFromFile,
    processFileData,
    exportCharactersToJSON,
    clearAllCharacters,
    downloadCharacterData,
    Player,
    Npc,
    Mob
};

console.log("=== DATA.JS INITIALIZATION COMPLETE ===");