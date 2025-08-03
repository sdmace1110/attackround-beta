// Main Script for D&D Round Tracker SPA
console.log("=== SCRIPT.JS LOADING ===");

// Wait for DOM to load
document.addEventListener('DOMContentLoaded', function() {
    console.log("=== DOM LOADED - INITIALIZING APP ===");
    
    // Get all DOM elements
    const elements = {
        splashScreen: document.getElementById('splash-screen'),
        gameScreen: document.getElementById('game-screen'),
        characterForm: document.getElementById('character-form'),
        characterType: document.getElementById('character-type'),
        playerNameGroup: document.getElementById('player-name-group'),
        playerName: document.getElementById('player-name'),
        startGameBtn: document.getElementById('start-game-btn'),
        
        // File control buttons
        loadFileBtn: document.getElementById('load-file-btn'),
        clearAllBtn: document.getElementById('clear-all-btn'),
        downloadDataBtn: document.getElementById('download-data-btn'),
        setInitiativesBtn: document.getElementById('set-initiatives-btn'),
        
        // Modal elements
        initiativeModal: document.getElementById('initiative-modal'),
        closeInitiativeModal: document.getElementById('close-initiative-modal'),
        initiativeList: document.getElementById('initiative-list'),
        saveInitiativesBtn: document.getElementById('save-initiatives-btn'),
        cancelInitiativesBtn: document.getElementById('cancel-initiatives-btn'),
        rollInitiativesBtn: document.getElementById('roll-initiatives-btn'),
        
        // Splash grids
        playersGrid: document.getElementById('players-grid'),
        npcsGrid: document.getElementById('npcs-grid'),
        mobsGrid: document.getElementById('mobs-grid'),
        
        // Game screen elements
        addCharacterBtn: document.getElementById('add-character-btn'),
        roundCounter: document.getElementById('round-counter'),
        currentInitiative: document.getElementById('current-initiative'),
        cycleInitiativeBtn: document.getElementById('cycle-initiative-btn'),
        navHamburgerBtn: document.getElementById('nav-hamburger-btn'),
        stickyNav: document.querySelector('.sticky-nav'),
        
        // Game grids
        gamePlayersGrid: document.getElementById('game-players-grid'),
        gameNpcsGrid: document.getElementById('game-npcs-grid'),
        gameMobsGrid: document.getElementById('game-mobs-grid')
    };
    
    console.log("DOM elements retrieved:", elements);
    
    // App state
    let appState = {
        currentScreen: 'splash',
        charactersAdded: 0
    };
    
    console.log("Initial app state:", appState);
    
    // Event Listeners
    setupEventListeners();
    
    function setupEventListeners() {
        console.log("=== SETTING UP EVENT LISTENERS ===");
        
        // Character type change handler
        elements.characterType.addEventListener('change', function() {
            console.log("Character type changed to:", this.value);
            handleCharacterTypeChange(this.value);
        });
        
        // Form submission handler
        elements.characterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            console.log("=== FORM SUBMITTED ===");
            handleFormSubmission();
        });
        
        // Start game button
        elements.startGameBtn.addEventListener('click', function() {
            console.log("Start game button clicked");
            switchToGameScreen();
        });
        
        // Game screen buttons
        elements.addCharacterBtn.addEventListener('click', function() {
            console.log("Add character button clicked - switching to splash");
            switchToSplashScreen();
        });
        
        elements.cycleInitiativeBtn.addEventListener('click', function() {
            console.log("Cycle initiative button clicked");
            cycleInitiative();
        });
        
        // Navigation hamburger menu
        elements.navHamburgerBtn.addEventListener('click', function() {
            console.log("Hamburger menu button clicked");
            toggleNavMenu();
        });
        
        // File control event listeners
        elements.loadFileBtn.addEventListener('click', function() {
            console.log("Load file button clicked");
            loadCharactersFromFile();
        });
        
        elements.clearAllBtn.addEventListener('click', function() {
            console.log("Clear all button clicked");
            clearAllCharacters();
        });
        
        elements.downloadDataBtn.addEventListener('click', function() {
            console.log("Download data button clicked");
            window.gameData.downloadCharacterData();
        });
        
        // Initiative modal event listeners
        elements.setInitiativesBtn.addEventListener('click', function() {
            console.log("Set initiatives button clicked");
            openInitiativeModal();
        });
        
        elements.closeInitiativeModal.addEventListener('click', function() {
            console.log("Close initiative modal clicked");
            closeInitiativeModal();
        });
        
        elements.cancelInitiativesBtn.addEventListener('click', function() {
            console.log("Cancel initiatives button clicked");
            closeInitiativeModal();
        });
        
        elements.saveInitiativesBtn.addEventListener('click', function() {
            console.log("Save initiatives button clicked");
            saveInitiatives();
        });
        
        elements.rollInitiativesBtn.addEventListener('click', function() {
            console.log("Roll initiatives button clicked");
            rollInitiatives();
        });
        
        // Collapse arrow event listeners
        document.addEventListener('click', function(e) {
            if (e.target.closest('.collapse-arrow')) {
                const arrow = e.target.closest('.collapse-arrow');
                const targetId = arrow.dataset.target;
                toggleContainerCollapse(targetId, arrow);
            }
        });
        
        // Modal backdrop click to close
        elements.initiativeModal.addEventListener('click', function(e) {
            if (e.target === elements.initiativeModal) {
                closeInitiativeModal();
            }
        });
        
        // Window resize handler for responsive nav menu
        window.addEventListener('resize', function() {
            const nav = elements.stickyNav;
            const isMobile = window.innerWidth <= 920;
            
            // Reset menu states when switching between mobile and desktop
            if (!isMobile) {
                nav.classList.remove('mobile-menu-open');
                elements.navHamburgerBtn.classList.remove('active');
            }
        });
        
        console.log("Event listeners setup complete");
    }
    
    function handleCharacterTypeChange(type) {
        console.log("=== HANDLING CHARACTER TYPE CHANGE ===");
        console.log("Selected type:", type);
        
        if (type === 'player') {
            elements.playerNameGroup.style.display = 'block';
            elements.playerName.required = true;
            console.log("Player name field shown and made required");
        } else {
            elements.playerNameGroup.style.display = 'none';
            elements.playerName.required = false;
            elements.playerName.value = '';
            console.log("Player name field hidden and cleared");
        }
    }
    
    function handleFormSubmission() {
        console.log("=== PROCESSING FORM SUBMISSION ===");
        
        const formData = new FormData(elements.characterForm);
        const characterData = {};
        
        // Extract form data
        for (let [key, value] of formData.entries()) {
            characterData[key] = value;
        }
        
        console.log("Raw form data:", characterData);
        
        // Validate and process data
        const processedData = {
            characterName: characterData.characterName,
            maxHps: parseInt(characterData.maxHps),
            currentHps: characterData.currentHps ? parseInt(characterData.currentHps) : parseInt(characterData.maxHps),
            numOfAttacks: parseInt(characterData.numOfAttacks),
            baseDamage: parseInt(characterData.baseDamage),
            notes: characterData.notes || '',
            type: characterData.type
        };
        
        if (characterData.type === 'player') {
            processedData.playerName = characterData.playerName;
        }
        
        console.log("Processed character data:", processedData);
        
        // Validate required fields
        if (!processedData.characterName || !processedData.type) {
            console.error("Validation failed: Missing required fields");
            alert("Please fill in all required fields");
            return;
        }
        
        // Add character to data
        const character = window.gameData.addCharacter(processedData.type, processedData);
        
        if (character) {
            console.log("Character successfully added:", character);
            
            // Update UI
            renderCharacterCard(character, 'splash');
            updateStartGameButton();
            
            // Reset form
            elements.characterForm.reset();
            elements.playerNameGroup.style.display = 'none';
            elements.playerName.required = false;
            
            appState.charactersAdded++;
            console.log("App state updated. Characters added:", appState.charactersAdded);
            
            // Show success feedback
            showTemporaryMessage("Character added successfully!", 'success');
        } else {
            console.error("Failed to add character");
            showTemporaryMessage("Failed to add character. Please try again.", 'error');
        }
    }
    
    function renderCharacterCard(character, screen = 'splash') {
        console.log("=== RENDERING CHARACTER CARD ===");
        console.log("Character:", character);
        console.log("Screen:", screen);
        
        const card = document.createElement('div');
        card.className = `character-card ${character.type}`;
        card.dataset.type = character.type;
        
        // Use a more reliable index that gets recalculated
        const characterIndex = getCharacterArrayIndex(character);
        card.dataset.index = characterIndex;
        card.dataset.characterName = character.characterName; // For easier debugging
        
        let cardHTML = `
            <button class="delete-btn" onclick="deleteCharacter('${character.type}', ${characterIndex})" aria-label="Delete Character">&times;</button>
            
            <div class="card-header">
                <h3 class="character-name">${character.characterName}</h3>
                ${character.playerName ? `<div class="player-name">${character.playerName}</div>` : ''}
            </div>
            
            <div class="card-body">
                <div class="initiative-section">
                    <div class="initiative-label">Initiative</div>
                    <div class="initiative-value">${character.initiative || 0}</div>
                </div>
                
                <div class="stats-grid">
                    <div class="stat-group hp-group">
                        <div class="stat-label">Health</div>
                        <div class="stat-values">
                            <span class="current-hp">${character.currentHps}</span>
                            <span class="hp-separator">/</span>
                            <span class="max-hp">${character.maxHps}</span>
                        </div>
                    </div>
                    
                    <div class="stat-group combat-group">
                        <div class="stat-label">Combat</div>
                        <div class="stat-values">
                            <span class="attacks">${character.numOfAttacks} atk</span>
                            <span class="damage">${character.baseDamage} dmg</span>
                        </div>
                    </div>
                </div>
            </div>
            
            ${character.notes ? `<div class="character-notes">${character.notes}</div>` : ''}
        `;
        
        if (character.notes) {
            cardHTML += `<div class="character-notes">Notes: ${character.notes}</div>`;
        }
        
        card.innerHTML = cardHTML;
        
        // Add to appropriate grid
        const targetGrid = getTargetGrid(character.type, screen);
        if (targetGrid) {
            targetGrid.appendChild(card);
            console.log("Character card rendered and added to grid");
        } else {
            console.error("Could not find target grid for", character.type, screen);
        }
    }
    
    function getCharacterIndex(character) {
        // This function returns the index within the appropriate array
        return getCharacterArrayIndex(character);
    }
    
    function getTargetGrid(type, screen) {
        const prefix = screen === 'splash' ? '' : 'game-';
        switch(type) {
            case 'player':
                return document.getElementById(`${prefix}players-grid`);
            case 'npc':
                return document.getElementById(`${prefix}npcs-grid`);
            case 'mob':
                return document.getElementById(`${prefix}mobs-grid`);
            default:
                console.error("Invalid character type:", type);
                return null;
        }
    }
    
    function updateStartGameButton() {
        console.log("=== UPDATING START GAME BUTTON ===");
        const totalCharacters = window.gameData.Players.length + window.gameData.Npcs.length + window.gameData.Mobs.length;
        console.log("Total characters:", totalCharacters);
        
        if (totalCharacters > 0) {
            elements.startGameBtn.style.display = 'block';
            console.log("Start game button shown");
        } else {
            elements.startGameBtn.style.display = 'none';
            console.log("Start game button hidden");
        }
    }
    
    function switchToGameScreen() {
        console.log("=== SWITCHING TO GAME SCREEN ===");
        
        elements.splashScreen.style.display = 'none';
        elements.gameScreen.style.display = 'block';
        appState.currentScreen = 'game';
        
        // Scroll to top of the document
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Render all characters in game screen
        renderAllCharactersInGameScreen();
        
        // Initialize game state
        initializeGameState();
        
        console.log("Switched to game screen successfully");
    }
    
    function toggleNavMenu() {
        console.log("=== TOGGLING NAVIGATION MENU ===");
        
        const nav = elements.stickyNav;
        const hamburger = elements.navHamburgerBtn;
        
        // Check if we're on mobile/tablet (920px and below)
        const isMobile = window.innerWidth <= 920;
        
        if (isMobile) {
            // Mobile/tablet: toggle dropdown menu
            nav.classList.toggle('mobile-menu-open');
            hamburger.classList.toggle('active');
            console.log("Toggled mobile menu");
        } else {
            // Desktop: hamburger should not be visible, but just in case
            console.log("Desktop mode - hamburger should not be visible");
        }
    }
    
    function switchToSplashScreen() {
        console.log("=== SWITCHING TO SPLASH SCREEN ===");
        
        elements.gameScreen.style.display = 'none';
        elements.splashScreen.style.display = 'block';
        appState.currentScreen = 'splash';
        
        console.log("Switched to splash screen successfully");
    }
    
    function renderAllCharactersInGameScreen() {
        console.log("=== RENDERING ALL CHARACTERS IN GAME SCREEN ===");
        
        // Clear existing cards
        elements.gamePlayersGrid.innerHTML = '<h2 class="grid-title player-title">Players</h2>';
        elements.gameNpcsGrid.innerHTML = '<h2 class="grid-title npc-title">NPCs</h2>';
        elements.gameMobsGrid.innerHTML = '<h2 class="grid-title mob-title">Monsters</h2>';
        
        // Render all characters
        window.gameData.Players.forEach(player => renderCharacterCard(player, 'game'));
        window.gameData.Npcs.forEach(npc => renderCharacterCard(npc, 'game'));
        window.gameData.Mobs.forEach(mob => renderCharacterCard(mob, 'game'));
        
        console.log("All characters rendered in game screen");
    }
    
    function initializeGameState() {
        console.log("=== INITIALIZING GAME STATE ===");
        
        window.gameData.gameState.currentRound = 1;
        window.gameData.gameState.currentInitiative = 30; // Start at 30 for proper cycling
        
        // Update UI
        elements.roundCounter.textContent = window.gameData.gameState.currentRound;
        elements.currentInitiative.textContent = 'Click Next to Begin';
        
        // Reset all card states
        markAllCardsTurnOver();
        
        console.log("Game state initialized:", window.gameData.gameState);
    }
    
    function incrementRound() {
        console.log("=== INCREMENTING ROUND ===");
        
        // Clear any existing highlights and mark all cards as "turn over"
        clearInitiativeHighlights();
        markAllCardsTurnOver();
        
        window.gameData.gameState.currentRound++;
        elements.roundCounter.textContent = window.gameData.gameState.currentRound;
        
        console.log("Round incremented to:", window.gameData.gameState.currentRound);
        
        showTemporaryMessage(`Round ${window.gameData.gameState.currentRound}`, 'info');
    }
    
    function cycleInitiative() {
        console.log("=== CYCLING INITIATIVE ===");
        
        const allCharacters = window.gameData.getAllCharacters();
        console.log("All characters for initiative:", allCharacters);
        
        if (allCharacters.length === 0) {
            console.log("No characters available for initiative");
            elements.currentInitiative.textContent = '-';
            return;
        }
        
        // Clear previous highlights
        clearInitiativeHighlights();
        
        // Start new round if currentInitiative is below minimum or first time
        const minInitiative = Math.min(...allCharacters.map(char => char.initiative || 0));
        if (window.gameData.gameState.currentInitiative < minInitiative) {
            // Round is complete - show banner first
            const currentRound = window.gameData.gameState.currentRound;
            showRoundCompletionBanner(currentRound);
            
            // Increment round
            incrementRound();
            
            // Reset initiative cycle for the new round
            resetInitiativeCycle();
            
            console.log(`Round ${currentRound} completed, starting round ${window.gameData.gameState.currentRound}`);
            return;
        }
        
        // Find next character(s) with highest remaining initiative
        let foundCharacters = [];
        for (let init = window.gameData.gameState.currentInitiative; init >= 0; init--) {
            foundCharacters = allCharacters.filter(char => (char.initiative || 0) === init);
            if (foundCharacters.length > 0) {
                window.gameData.gameState.currentInitiative = init;
                break;
            }
        }
        
        if (foundCharacters.length > 0) {
            // Update display with character type styling
            if (foundCharacters.length === 1) {
                const character = foundCharacters[0];
                const characterName = `<span class="character-name-${character.type}">${character.characterName}</span>`;
                elements.currentInitiative.innerHTML = `${characterName} (${window.gameData.gameState.currentInitiative})`;
            } else {
                // For multiple characters, show count and determine dominant type color
                const types = foundCharacters.map(c => c.type);
                const dominantType = types[0]; // Use first character's type for color
                elements.currentInitiative.innerHTML = `<span class="character-name-${dominantType}">${foundCharacters.length} characters</span> (${window.gameData.gameState.currentInitiative})`;
            }
            
            // Highlight active character cards
            highlightActiveCharacters(foundCharacters);
            
            console.log(`Initiative ${window.gameData.gameState.currentInitiative}: ${foundCharacters.map(c => c.characterName).join(', ')}`);
            
            // Prepare for next iteration (decrement for next click)
            window.gameData.gameState.currentInitiative--;
        } else {
            // No more characters this round - start new round on next click
            console.log("No more characters this round");
            elements.currentInitiative.textContent = 'Round Complete - Click Next';
            window.gameData.gameState.currentInitiative = -1; // Force new round on next click
        }
    }
    
    function showTemporaryMessage(message, type = 'info') {
        console.log(`=== SHOWING MESSAGE (${type.toUpperCase()}) ===`);
        console.log("Message:", message);
        
        const messageDiv = document.createElement('div');
        messageDiv.className = `temp-message ${type}`;
        messageDiv.textContent = message;
        messageDiv.style.cssText = `
            position: fixed;
            top: 20px;
            right: 20px;
            padding: 12px 20px;
            border-radius: 8px;
            color: white;
            font-weight: 600;
            z-index: 1000;
            animation: slideInRight 0.3s ease-out;
            background: ${type === 'success' ? 'var(--player-color)' : 
                       type === 'error' ? 'var(--mob-color)' : 'var(--npc-color)'};
            box-shadow: 0 4px 20px rgba(0,0,0,0.3);
        `;
        
        document.body.appendChild(messageDiv);
        
        setTimeout(() => {
            messageDiv.style.animation = 'slideOutRight 0.3s ease-in forwards';
            setTimeout(() => {
                if (document.body.contains(messageDiv)) {
                    document.body.removeChild(messageDiv);
                }
            }, 300);
        }, 3000);
    }
    
    function showRoundCompletionBanner(completedRoundNumber) {
        console.log(`=== SHOWING ROUND COMPLETION BANNER ===`);
        console.log("Completed round:", completedRoundNumber);
        
        const banner = document.getElementById('round-completion-banner');
        const bannerText = document.getElementById('banner-text');
        
        if (!banner || !bannerText) {
            console.error("Round completion banner elements not found");
            return;
        }
        
        // Set the banner text
        bannerText.textContent = `Round ${completedRoundNumber} has concluded`;
        
        // Show the banner with fade-in animation
        banner.style.display = 'flex';
        setTimeout(() => {
            banner.classList.add('show');
        }, 50); // Small delay to ensure display:flex takes effect
        
        // Auto-hide after 3.5 seconds with fade-out
        setTimeout(() => {
            banner.classList.add('fade-out');
            banner.classList.remove('show');
            
            // Clean up after animation completes
            setTimeout(() => {
                banner.style.display = 'none';
                banner.classList.remove('fade-out');
            }, 500); // Match the CSS transition duration
        }, 3500);
    }
    
    function highlightActiveCharacters(characters) {
        console.log("=== HIGHLIGHTING ACTIVE CHARACTERS ===");
        console.log("Characters to highlight:", characters);
        
        let firstHighlightedCard = null;
        
        characters.forEach(character => {
            console.log(`Looking for cards for ${character.characterName} (type: ${character.type})`);
            // Target only game screen cards when we're in game mode
            const gameScreen = document.getElementById('game-screen');
            const isGameMode = gameScreen && gameScreen.style.display !== 'none';
            
            let cards;
            if (isGameMode) {
                // Look for cards specifically in the game screen
                cards = gameScreen.querySelectorAll(`.character-card[data-type="${character.type}"]`);
                console.log(`Found ${cards.length} cards of type ${character.type} in game screen`);
            } else {
                // Fallback to global search
                cards = document.querySelectorAll(`.character-card[data-type="${character.type}"]`);
                console.log(`Found ${cards.length} cards of type ${character.type} globally`);
            }
            
            const characterIndex = getCharacterArrayIndex(character);
            console.log(`Character index: ${characterIndex}`);
            
            cards.forEach((card, cardIndex) => {
                console.log(`Card ${cardIndex}: data-index=${card.dataset.index}, looking for index=${characterIndex}`);
                if (parseInt(card.dataset.index) === characterIndex) {
                    card.classList.add('active-turn');
                    card.classList.remove('turn-over');
                    
                    // Store the first highlighted card for scrolling
                    if (!firstHighlightedCard) {
                        firstHighlightedCard = card;
                        console.log("Set first highlighted card:", card);
                    }
                    
                    console.log(`Highlighted ${character.characterName}'s card`);
                }
            });
        });
        
        // Scroll to the first highlighted character card
        if (firstHighlightedCard) {
            console.log("Scrolling to first highlighted character:", firstHighlightedCard);
            console.log("Card position:", firstHighlightedCard.getBoundingClientRect());
            
            // Add a small delay to ensure the card highlighting has completed
            setTimeout(() => {
                // Calculate offset for sticky nav
                const stickyNav = document.querySelector('.sticky-nav');
                const navHeight = stickyNav ? stickyNav.offsetHeight : 0;
                
                // Get card position
                const cardRect = firstHighlightedCard.getBoundingClientRect();
                const cardTop = cardRect.top + window.pageYOffset;
                
                // Scroll to position that accounts for sticky nav + some padding
                const targetY = cardTop - navHeight - 20;
                
                window.scrollTo({
                    top: targetY,
                    behavior: 'smooth'
                });
                
                console.log(`Scroll initiated to Y: ${targetY} (card top: ${cardTop}, nav height: ${navHeight})`);
            }, 100);
        } else {
            console.log("No card found to scroll to");
        }
    }
    
    function clearInitiativeHighlights() {
        console.log("=== CLEARING INITIATIVE HIGHLIGHTS ===");
        
        const activeCards = document.querySelectorAll('.character-card.active-turn');
        activeCards.forEach(card => {
            card.classList.remove('active-turn');
            card.classList.add('turn-over');
            console.log("Cleared highlight and marked turn over");
        });
    }
    
    function markAllCardsTurnOver() {
        console.log("=== MARKING ALL CARDS TURN OVER ===");
        
        const allCards = document.querySelectorAll('.character-card');
        allCards.forEach(card => {
            card.classList.remove('active-turn');
            card.classList.remove('turn-over');
            console.log("Reset card state for new round");
        });
    }
    
    // Global delete function (called from HTML)
    window.deleteCharacter = function(type, index) {
        console.log("=== DELETING CHARACTER ===");
        console.log("Type:", type, "Index:", index);
        
        if (confirm("Are you sure you want to delete this character?")) {
            window.gameData.removeCharacter(type, index);
            
            // Re-render both screens
            renderAllCharactersInSplashScreen();
            if (appState.currentScreen === 'game') {
                renderAllCharactersInGameScreen();
            }
            
            updateStartGameButton();
            appState.charactersAdded--;
            
            console.log("Character deleted successfully");
            showTemporaryMessage("Character deleted", 'error');
        }
    };
    
    function renderAllCharactersInSplashScreen() {
        console.log("=== RENDERING ALL CHARACTERS IN SPLASH SCREEN ===");
        
        // Clear existing cards but preserve titles with collapse arrows
        elements.playersGrid.innerHTML = `
            <h2 class="grid-title player-title">
                Players
                <button class="collapse-arrow" data-target="players-grid" aria-label="Toggle Players">
                    <span class="arrow">▼</span>
                </button>
            </h2>
        `;
        elements.npcsGrid.innerHTML = `
            <h2 class="grid-title npc-title">
                NPCs
                <button class="collapse-arrow" data-target="npcs-grid" aria-label="Toggle NPCs">
                    <span class="arrow">▼</span>
                </button>
            </h2>
        `;
        elements.mobsGrid.innerHTML = `
            <h2 class="grid-title mob-title">
                Monsters
                <button class="collapse-arrow" data-target="mobs-grid" aria-label="Toggle Monsters">
                    <span class="arrow">▼</span>
                </button>
            </h2>
        `;
        
        // Render all characters
        window.gameData.Players.forEach(player => renderCharacterCard(player, 'splash'));
        window.gameData.Npcs.forEach(npc => renderCharacterCard(npc, 'splash'));
        window.gameData.Mobs.forEach(mob => renderCharacterCard(mob, 'splash'));
        
        console.log("All characters rendered in splash screen");
    }
    
    // Function to load characters from file
    async function loadCharactersFromFile() {
        console.log("=== LOADING CHARACTERS FROM FILE (UI) ===");
        
        try {
            showTemporaryMessage("Loading characters from file...", 'info');
            
            const result = await window.gameData.loadCharactersFromFile();
            
            if (result.success) {
                console.log("File loading successful:", result);
                
                // Re-render both screens
                renderAllCharactersInSplashScreen();
                if (appState.currentScreen === 'game') {
                    renderAllCharactersInGameScreen();
                }
                
                updateStartGameButton();
                appState.charactersAdded += result.totalLoaded;
                
                showTemporaryMessage(
                    `Loaded ${result.totalLoaded} characters (${result.counts.players} players, ${result.counts.npcs} NPCs, ${result.counts.mobs} mobs)`,
                    'success'
                );
            } else {
                console.error("File loading failed:", result.error);
                showTemporaryMessage(`Failed to load file: ${result.error}`, 'error');
            }
        } catch (error) {
            console.error("Error in loadCharactersFromFile:", error);
            showTemporaryMessage(`Error loading file: ${error.message}`, 'error');
        }
    }
    
    // Function to clear all characters
    function clearAllCharacters() {
        console.log("=== CLEARING ALL CHARACTERS (UI) ===");
        
        if (confirm("Are you sure you want to clear all characters? This action cannot be undone.")) {
            window.gameData.clearAllCharacters();
            
            // Re-render both screens
            renderAllCharactersInSplashScreen();
            if (appState.currentScreen === 'game') {
                renderAllCharactersInGameScreen();
            }
            
            updateStartGameButton();
            appState.charactersAdded = 0;
            
            console.log("All characters cleared successfully");
            showTemporaryMessage("All characters cleared", 'error');
        }
    }
    
    // Function to toggle container collapse
    function toggleContainerCollapse(targetId, arrowElement) {
        console.log("=== TOGGLING CONTAINER COLLAPSE ===");
        console.log("Target ID:", targetId);
        
        const container = document.getElementById(targetId);
        const arrow = arrowElement.querySelector('.arrow');
        
        if (container.classList.contains('collapsed')) {
            // Expand
            container.classList.remove('collapsed');
            arrowElement.classList.remove('collapsed');
            console.log("Container expanded:", targetId);
        } else {
            // Collapse
            container.classList.add('collapsed');
            arrowElement.classList.add('collapsed');
            console.log("Container collapsed:", targetId);
        }
    }
    
    // Function to open initiative modal
    function openInitiativeModal() {
        console.log("=== OPENING INITIATIVE MODAL ===");
        
        const allCharacters = window.gameData.getAllCharacters();
        console.log("Characters for initiative:", allCharacters);
        
        if (allCharacters.length === 0) {
            console.log("No characters available to set initiatives");
            return;
        }
        
        // Populate initiative list
        populateInitiativeList(allCharacters);
        
        // Show modal
        elements.initiativeModal.style.display = 'flex';
        
        console.log("Initiative modal opened");
    }
    
    // Function to close initiative modal
    function closeInitiativeModal() {
        console.log("=== CLOSING INITIATIVE MODAL ===");
        
        elements.initiativeModal.style.display = 'none';
        
        console.log("Initiative modal closed");
    }

    // Make functions globally accessible
    window.closeInitiativeModal = closeInitiativeModal;
    window.saveInitiativeValues = saveInitiatives;
    
    // Function to populate initiative list
    function populateInitiativeList(characters) {
        console.log("=== POPULATING INITIATIVE LIST ===");
        
        elements.initiativeList.innerHTML = '';
        
        characters.forEach((character, index) => {
            const item = document.createElement('div');
            item.className = `initiative-item ${character.type}`;
            item.innerHTML = `
                <div class="character-info">
                    <div class="character-name">${character.characterName}</div>
                    <div class="character-type">${character.type}${character.playerName ? ` (${character.playerName})` : ''}</div>
                </div>
                <input type="number" 
                       class="initiative-input" 
                       data-character-type="${character.type}" 
                       data-character-index="${getCharacterArrayIndex(character)}"
                       value="${character.initiative || 0}" 
                       min="0" 
                       max="30"
                       placeholder="0">
            `;
            
            elements.initiativeList.appendChild(item);
            console.log(`Initiative item created for ${character.characterName}`);
        });
        
        console.log("Initiative list populated with", characters.length, "characters");
    }
    
    // Function to get character array index
    function getCharacterArrayIndex(character) {
        switch(character.type) {
            case 'player':
                return window.gameData.Players.indexOf(character);
            case 'npc':
                return window.gameData.Npcs.indexOf(character);
            case 'mob':
                return window.gameData.Mobs.indexOf(character);
            default:
                return -1;
        }
    }
    
    // Function to save initiatives
    function saveInitiatives() {
        console.log("=== SAVING INITIATIVES ===");
        
        const inputs = elements.initiativeList.querySelectorAll('.initiative-input');
        let updatedCount = 0;
        
        inputs.forEach(input => {
            const type = input.dataset.characterType;
            const index = parseInt(input.dataset.characterIndex);
            const initiative = parseInt(input.value) || 0;
            
            console.log(`Updating ${type} at index ${index} with initiative ${initiative}`);
            
            let character;
            switch(type) {
                case 'player':
                    character = window.gameData.Players[index];
                    break;
                case 'npc':
                    character = window.gameData.Npcs[index];
                    break;
                case 'mob':
                    character = window.gameData.Mobs[index];
                    break;
            }
            
            if (character) {
                character.initiative = initiative;
                updatedCount++;
                console.log(`Updated ${character.characterName} initiative to ${initiative}`);
            }
        });
        
        // Re-render character cards to show new initiative values
        renderAllCharactersInSplashScreen();
        if (appState.currentScreen === 'game') {
            renderAllCharactersInGameScreen();
        }
        
        // Reset initiative cycle to account for new initiative values
        resetInitiativeCycle();
        
        // Close modal
        closeInitiativeModal();
        
        console.log(`Updated initiative for ${updatedCount} characters`);
    }
    
    function resetInitiativeCycle() {
        console.log("=== RESETTING INITIATIVE CYCLE ===");
        
        // Clear any existing highlights
        clearInitiativeHighlights();
        
        // Reset initiative tracking to highest value
        const allCharacters = window.gameData.getAllCharacters();
        if (allCharacters.length > 0) {
            const maxInitiative = Math.max(...allCharacters.map(char => char.initiative || 0));
            window.gameData.gameState.currentInitiative = maxInitiative + 1; // Start above max for proper cycling
            
            // Update UI
            elements.currentInitiative.textContent = 'Click Next to Begin';
            
            console.log(`Initiative cycle reset. Max initiative: ${maxInitiative}, starting at: ${window.gameData.gameState.currentInitiative}`);
        } else {
            // No characters, reset to default
            window.gameData.gameState.currentInitiative = 30;
            elements.currentInitiative.textContent = '-';
            console.log("No characters found, reset to default initiative value");
        }
        
        // Mark all cards as turn over (reset state)
        markAllCardsTurnOver();
    }
    
    // Function to roll initiatives automatically
    function rollInitiatives() {
        console.log("=== ROLLING INITIATIVES ===");
        
        const inputs = elements.initiativeList.querySelectorAll('.initiative-input');
        
        inputs.forEach(input => {
            // Roll 1d20 for each character
            const roll = Math.floor(Math.random() * 20) + 1;
            input.value = roll;
            console.log(`Rolled ${roll} for character`);
        });
        
        console.log("All initiatives rolled");
    }
    
    // Add CSS for animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                opacity: 0;
                transform: translateX(100px);
            }
            to {
                opacity: 1;
                transform: translateX(0);
            }
        }
        
        @keyframes slideOutRight {
            from {
                opacity: 1;
                transform: translateX(0);
            }
            to {
                opacity: 0;
                transform: translateX(100px);
            }
        }
    `;
    document.head.appendChild(style);
    
    console.log("=== APP INITIALIZATION COMPLETE ===");
    console.log("Final app state:", appState);
    console.log("Available game data:", window.gameData);
    
    // Auto-load characters from file on startup (but don't fail if file doesn't exist)
    console.log("=== AUTO-LOADING CHARACTERS ON STARTUP ===");
    setTimeout(async () => {
        try {
            const result = await window.gameData.loadCharactersFromFile();
            if (result && result.success) {
                console.log("Auto-load completed successfully");
                renderAllCharactersInSplashScreen();
                updateStartGameButton();
            } else {
                console.log("Auto-load failed or no characters in file");
            }
        } catch (error) {
            console.log("Auto-load failed (this is normal if data.txt is empty or doesn't exist):", error.message);
        }
    }, 500);
});