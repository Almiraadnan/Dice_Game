        let playerTotalScore = 0;
        let computerTotalScore = 0;
        let roundCount = 0;
        const maxRounds = 10;

        const rollBtn = document.getElementById('rollBtn');
        const roundCounterDisplay = document.getElementById('roundCounter');
        
        const playerDice = document.getElementById('playerDice');
        const computerDice = document.getElementById('computerDice');
        
        const playerCurrentDisplay = document.getElementById('playerCurrent');
        const computerCurrentDisplay = document.getElementById('computerCurrent');
        
        const playerTotalDisplay = document.getElementById('playerTotal');
        const computerTotalDisplay = document.getElementById('computerTotal');
        
        const modalOverlay = document.getElementById('modalOverlay');
        const modalBox = document.getElementById('modalBox');
        const winnerTitle = document.getElementById('winnerTitle');
        const winnerSummary = document.getElementById('winnerSummary');

        const diceProfiles = {
            1: [4],
            2: [0, 8],
            3: [0, 4, 8],
            4: [0, 2, 6, 8],
            5: [0, 2, 4, 6, 8],
            6: [0, 2, 3, 5, 6, 8]
        };


        function renderDiceDots(diceElement, value) {
            const dots = diceElement.querySelectorAll('.dot');
    
            dots.forEach(dot => dot.style.visibility = 'hidden');
        
            const activeIndexes = diceProfiles[value];
            activeIndexes.forEach(index => {
                dots[index].style.visibility = 'visible';
            });
        }

        renderDiceDots(playerDice, 5);
        renderDiceDots(computerDice, 3);

        rollBtn.addEventListener('click', () => {
            if (roundCount >= maxRounds) return;

            
            playerDice.classList.add('spinning');
            computerDice.classList.add('spinning');
            rollBtn.disabled = true;

            setTimeout(() => {
              
                const playerRoll = Math.floor(Math.random() * 6) + 1;
                const computerRoll = Math.floor(Math.random() * 6) + 1;

                renderDiceDots(playerDice, playerRoll);
                renderDiceDots(computerDice, computerRoll);

              
                playerCurrentDisplay.textContent = playerRoll;
                computerCurrentDisplay.textContent = computerRoll;

            
                playerTotalScore += playerRoll;
                computerTotalScore += computerRoll;

                playerTotalDisplay.textContent = playerTotalScore;
                computerTotalDisplay.textContent = computerTotalScore;

                roundCount++;
                roundCounterDisplay.textContent = `Round: ${roundCount} / ${maxRounds}`;

                playerDice.classList.remove('spinning');
                computerDice.classList.remove('spinning');
                rollBtn.disabled = false;

                if (roundCount === maxRounds) {
                    endGame();
                }
            }, 300);
        });

        
        function endGame() {
            let titleText = "";
            let themeColor = "";

            if (playerTotalScore > computerTotalScore) {
                titleText = "🎉 Victory!";
                themeColor = "#00d2ff"; 
            } else if (computerTotalScore > playerTotalScore) {
                titleText = "💥 Defeat!";
                themeColor = "#ff007f"; 
            } else {
                titleText = "🤝 It's a Tie!";
                themeColor = "#ffffff";
            }

            modalBox.style.borderColor = themeColor;
            modalBox.style.boxShadow = `0 0 40px ${themeColor}4d`; 
            winnerTitle.style.color = themeColor;
            winnerTitle.textContent = titleText;
            
            winnerSummary.innerHTML = `The battle has concluded after 10 rounds!<br><br><strong>You:</strong> ${playerTotalScore} points<br><strong>Computer:</strong> ${computerTotalScore} points`;
            
            modalOverlay.classList.add('active');
        }

        function resetGame() {
            playerTotalScore = 0;
            computerTotalScore = 0;
            roundCount = 0;

            playerTotalDisplay.textContent = "0";
            computerTotalDisplay.textContent = "0";
            playerCurrentDisplay.textContent = "-";
            computerCurrentDisplay.textContent = "-";
            roundCounterDisplay.textContent = `Round: 0 / ${maxRounds}`;

            renderDiceDots(playerDice, 5);
            renderDiceDots(computerDice, 3);

            modalOverlay.classList.remove('active');
        }