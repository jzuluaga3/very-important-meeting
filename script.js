// Smoothie data with emojis and descriptions
const smoothieData = {
    tropical: {
        name: 'Tropical Paradise',
        emoji: '🥭',
        description: 'Mango, pineapple, coconut, and banana blend. A taste of the tropics!',
        color: 'linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%)'
    },
    berry: {
        name: 'Berry Blast',
        emoji: '🫐',
        description: 'Strawberries, blueberries, raspberries, and Greek yogurt. Antioxidant powerhouse!',
        color: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)'
    },
    green: {
        name: 'Green Goddess',
        emoji: '🥬',
        description: 'Spinach, kale, apple, banana, and ginger. Healthy and delicious!',
        color: 'linear-gradient(135deg, #d4fc79 0%, #96e6a1 100%)'
    },
    chocolate: {
        name: 'Chocolate Dream',
        emoji: '🍫',
        description: 'Chocolate, banana, peanut butter, and almond milk. Dessert in a cup!',
        color: 'linear-gradient(135deg, #8b6f47 0%, #d4a574 100%)'
    },
    peach: {
        name: 'Peach Perfection',
        emoji: '🍑',
        description: 'Fresh peaches, vanilla, honey, and Greek yogurt. Sweet and refreshing!',
        color: 'linear-gradient(135deg, #ffeaa7 0%, #fab1a0 100%)'
    },
    acai: {
        name: 'Acai Power Bowl',
        emoji: '🫐',
        description: 'Acai berries, granola, banana, and coconut. Instagram-worthy and nutritious!',
        color: 'linear-gradient(135deg, #a29bfe 0%, #6c5ce7 100%)'
    }
};

// Store selections
const selections = {};

// Initialize the page
document.addEventListener('DOMContentLoaded', function() {
    // Add click handlers to smoothie cards
    const smoothieCards = document.querySelectorAll('.smoothie-card');
    smoothieCards.forEach(card => {
        card.addEventListener('click', function() {
            const smoothieId = this.dataset.smoothie;
            highlightSmoothieCard(smoothieId);
        });
    });

    // Add change handlers to select dropdowns
    const smoothieSelects = document.querySelectorAll('.smoothie-select');
    smoothieSelects.forEach(select => {
        select.addEventListener('change', function() {
            const participant = this.dataset.participant;
            const smoothieId = this.value;
            handleSelection(participant, smoothieId);
        });
    });

    // Add visual feedback when hovering over smoothie cards
    smoothieCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px) scale(1.02)';
        });
        card.addEventListener('mouseleave', function() {
            if (!this.classList.contains('selected')) {
                this.style.transform = 'translateY(0) scale(1)';
            }
        });
    });
});

function highlightSmoothieCard(smoothieId) {
    // Remove selected class from all cards
    document.querySelectorAll('.smoothie-card').forEach(card => {
        card.classList.remove('selected');
    });

    // Add selected class to clicked card
    if (smoothieId) {
        const selectedCard = document.querySelector(`[data-smoothie="${smoothieId}"]`);
        if (selectedCard) {
            selectedCard.classList.add('selected');
        }
    }
}

function handleSelection(participant, smoothieId) {
    if (!smoothieId) {
        // Clear selection
        selections[participant] = null;
        updateSelectionDisplay(participant, null);
        return;
    }

    // Store selection
    selections[participant] = smoothieId;
    
    // Update UI
    updateSelectionDisplay(participant, smoothieId);
    
    // Highlight the selected smoothie card
    highlightSmoothieCard(smoothieId);
    
    // Show confirmation
    showSelectionConfirmation(participant, smoothieId);
    
    // Check if all participants have selected
    checkAllSelected();
}

function updateSelectionDisplay(participant, smoothieId) {
    const selectionContainer = document.querySelector(`[data-participant="${participant}"].participant-selection`);
    const selectedSmoothieDiv = selectionContainer.querySelector('.selected-smoothie');
    
    if (smoothieId && smoothieData[smoothieId]) {
        const smoothie = smoothieData[smoothieId];
        selectedSmoothieDiv.innerHTML = `
            <div class="selected-smoothie-content">
                <div class="selected-smoothie-icon" style="background: ${smoothie.color}; width: 60px; height: 60px; border-radius: 12px; display: flex; align-items: center; justify-content: center; font-size: 30px;">
                    ${smoothie.emoji}
                </div>
                <div class="selected-smoothie-info">
                    <h4>${smoothie.name}</h4>
                    <p>${smoothie.description}</p>
                </div>
            </div>
        `;
        selectedSmoothieDiv.classList.add('show');
        selectionContainer.classList.add('has-selection');
    } else {
        selectedSmoothieDiv.classList.remove('show');
        selectionContainer.classList.remove('has-selection');
    }
}

function showSelectionConfirmation(participant, smoothieId) {
    const smoothie = smoothieData[smoothieId];
    const participantName = document.querySelector(`[data-participant="${participant}"] h3`).textContent;
    
    // Create a temporary notification
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: white;
        padding: 20px;
        border-radius: 12px;
        box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2);
        z-index: 1000;
        animation: slideInRight 0.3s ease-out;
        max-width: 300px;
    `;
    notification.innerHTML = `
        <div style="display: flex; align-items: center; gap: 12px;">
            <div style="font-size: 30px;">${smoothie.emoji}</div>
            <div>
                <strong>${participantName}</strong> selected<br>
                <span style="color: #667eea;">${smoothie.name}</span>
            </div>
        </div>
    `;
    
    // Add animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from {
                transform: translateX(400px);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInRight 0.3s ease-out reverse';
        setTimeout(() => {
            notification.remove();
            style.remove();
        }, 300);
    }, 3000);
}

// Check if all participants have selected
function checkAllSelected() {
    const allParticipants = ['ashritha', 'emmie', 'janet', 'juan'];
    const allSelected = allParticipants.every(p => selections[p]);
    
    if (allSelected && !window.celebrationShown) {
        window.celebrationShown = true;
        celebrateAllSelected();
    }
}

function celebrateAllSelected() {
    // Create celebration message
    const celebration = document.createElement('div');
    celebration.style.cssText = `
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 40px;
        border-radius: 20px;
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        z-index: 2000;
        text-align: center;
        animation: popIn 0.5s ease-out;
    `;
    celebration.innerHTML = `
        <div style="font-size: 60px; margin-bottom: 20px;">🎉</div>
        <h2 style="font-size: 28px; margin-bottom: 10px;">All Orders Complete!</h2>
        <p style="font-size: 16px; opacity: 0.9;">Ready to get those smoothies! 🥤</p>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes popIn {
            from {
                transform: translate(-50%, -50%) scale(0.5);
                opacity: 0;
            }
            to {
                transform: translate(-50%, -50%) scale(1);
                opacity: 1;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(celebration);
    
    setTimeout(() => {
        celebration.style.animation = 'popIn 0.5s ease-out reverse';
        setTimeout(() => {
            celebration.remove();
            style.remove();
        }, 500);
    }, 3000);
}

