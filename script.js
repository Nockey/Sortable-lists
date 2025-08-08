// script.js

// ## 1. Select all the elements we need
const draggableItems = document.querySelectorAll('.item');
const listContainer = document.querySelector('#sortable-list');
const checkButton = document.querySelector('#check-btn');

// ## 2. Add event listeners to each draggable item
draggableItems.forEach(item => {
    // Event listener for when a drag operation starts
    item.addEventListener('dragstart', () => {
        // Use a slight delay to allow the drag image to be created before applying the class
        setTimeout(() => {
            item.classList.add('dragging');
        }, 0);
    });

    // Event listener for when a drag operation ends
    item.addEventListener('dragend', () => {
        item.classList.remove('dragging');
        // Log the final order after the item is dropped
        logFinalOrder();
    });
});

// ## 3. Add event listener to the list container for handling items dragged over it
listContainer.addEventListener('dragover', event => {
    // Prevent the browser's default behavior, which is to not allow dropping
    event.preventDefault();

    // Get the item currently being dragged
    const draggingItem = document.querySelector('.dragging');
    
    // Determine which element the dragged item should be placed before
    const afterElement = getDragAfterElement(listContainer, event.clientY);

    // Insert the dragging item in the correct position
    if (afterElement == null) {
        // If there is no element after, it means we are at the end of the list
        listContainer.appendChild(draggingItem);
    } else {
        // Insert the dragging item before the 'afterElement'
        listContainer.insertBefore(draggingItem, afterElement);
    }
});

/**
 * Helper function to determine the position to insert the dragged item.
 * It finds which list item is directly under the user's mouse cursor.
 * @param {HTMLElement} container The list container (`<ul>`).
 * @param {number} y The vertical coordinate of the mouse.
 * @returns {HTMLElement} The element that the dragged item should be inserted before.
 */
function getDragAfterElement(container, y) {
    // Get all items in the list that are NOT the one currently being dragged
    const draggableElements = [...container.querySelectorAll('.item:not(.dragging)')];

    // Find the element that is closest to and directly after the cursor's position
    return draggableElements.reduce((closest, child) => {
        const box = child.getBoundingClientRect(); // Gets the size and position of the element
        const offset = y - box.top - box.height / 2; // Calculate distance from cursor to the center of the item

        // We want the element whose center we are just above (negative offset)
        // and which is closer to zero than any previous one we found.
        if (offset < 0 && offset > closest.offset) {
            return { offset: offset, element: child };
        } else {
            return closest;
        }
    }, { offset: Number.NEGATIVE_INFINITY }).element;
}

/**
 * Function to get the current order of items and log it to the console.
 */
function logFinalOrder() {
    // Get all items in their new order from the DOM
    const items = document.querySelectorAll('.item');
    
    // Create an array of the text content from each item
    const currentOrder = Array.from(items).map(item => item.textContent);

    console.log("Final Order:", currentOrder);
}

// ## 4. Bonus: Add logic for the "Check Answer" button
const correctAnswer = ["Banana", "Orange", "Mango", "Apple"];

checkButton.addEventListener('click', () => {
    // Get the current order of items from the DOM
    const items = document.querySelectorAll('.item');
    const currentOrder = Array.from(items).map(item => item.textContent);

    // Compare the current order to the correct answer by converting both arrays to strings
    if (JSON.stringify(currentOrder) === JSON.stringify(correctAnswer)) {
        alert('Correct! 🎉 Well done!');
    } else {
        alert('Not quite, try again! 🤔');
    }
});

// Initial log of the order when the page loads
logFinalOrder();