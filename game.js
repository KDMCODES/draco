document.addEventListener('DOMContentLoaded', () => {
            // Game elements
            const gameBoard = document.getElementById('game-board');
            const timerElement = document.getElementById('timer');
            const movesElement = document.getElementById('moves');
            const pairsElement = document.getElementById('pairs');
            const resetButton = document.getElementById('reset-btn');
            const winMessage = document.getElementById('win-message');
            const finalTime = document.getElementById('final-time');
            const finalMoves = document.getElementById('final-moves');
            const playAgainButton = document.getElementById('play-again');
            
            // Game state
            let cards = [];
            let flippedCards = [];
            let matchedPairs = 0;
            let moves = 0;
            let timer = 0;
            let timerInterval;
            let gameStarted = false;
            
            // Card symbols
            const symbols = ['🍎', '🍌', '🍇', '🍊', '🍓', '🍉', '🍒', '🥝'];
            
            // Initialize game
            initializeGame();
            
            // Set up event listeners
            resetButton.addEventListener('click', resetGame);
            playAgainButton.addEventListener('click', resetGame);
            
            function initializeGame() {
                // Create pairs of cards
                let cardValues = [...symbols, ...symbols];
                
                // Shuffle the cards
                cardValues.sort(() => Math.random() - 0.5);
                
                // Create card elements
                gameBoard.innerHTML = '';
                cardValues.forEach((symbol, index) => {
                    const card = document.createElement('div');
                    card.className = 'card';
                    card.dataset.value = symbol;
                    card.innerHTML = `
                        <div class="card-front">${symbol}</div>
                        <div class="card-back"></div>
                    `;
                    card.addEventListener('click', () => flipCard(card));
                    gameBoard.appendChild(card);
                });
                
                cards = Array.from(document.querySelectorAll('.card'));
            }
            
            function flipCard(card) {
                // If card is already flipped or matched, do nothing
                if (card.classList.contains('flipped') || flippedCards.length >= 2) {
                    return;
                }
                
                // Start timer on first move
                if (!gameStarted) {
                    startTimer();
                    gameStarted = true;
                }
                
                // Flip the card
                card.classList.add('flipped');
                flippedCards.push(card);
                
                // Check for match if two cards are flipped
                if (flippedCards.length === 2) {
                    moves++;
                    movesElement.textContent = moves;
                    
                    setTimeout(checkForMatch, 500);
                }
            }
            
            function checkForMatch() {
                const [card1, card2] = flippedCards;
                const isMatch = card1.dataset.value === card2.dataset.value;
                
                if (isMatch) {
                    // Cards match - keep them flipped
                    card1.classList.add('matched');
                    card2.classList.add('matched');
                    matchedPairs++;
                    pairsElement.textContent = `${matchedPairs}/8`;
                    
                    // Check for win
                    if (matchedPairs === 8) {
                        endGame();
                    }
                } else {
                    // Cards don't match - flip them back
                    card1.classList.remove('flipped');
                    card2.classList.remove('flipped');
                }
                
                // Reset flipped cards array
                flippedCards = [];
            }
            
            function startTimer() {
                timer = 0;
                timerInterval = setInterval(() => {
                    timer++;
                    timerElement.textContent = `${timer}s`;
                }, 1000);
            }
            
            function stopTimer() {
                clearInterval(timerInterval);
            }
            
            function endGame() {
                stopTimer();
                finalTime.textContent = timer;
                finalMoves.textContent = moves;
                winMessage.classList.add('show');
            }
            
            function resetGame() {
                stopTimer();
                gameStarted = false;
                flippedCards = [];
                matchedPairs = 0;
                moves = 0;
                timer = 0;
                
                timerElement.textContent = '0s';
                movesElement.textContent = '0';
                pairsElement.textContent = '0/8';
                
                winMessage.classList.remove('show');
                
                initializeGame();
            }
        });