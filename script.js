const itemList = document.getElementById('itemList');
const listContainer = document.querySelector(".list-container");

function addItem() {
  const input = document.getElementById('itemInput');
  const text = input.value.trim();

  if (text !== '') {
    // Create list item
    const li = document.createElement('li');
    li.innerHTML = `${text} <span class="delete" style="cursor:pointer; color:red;">❌</span>`;
    itemList.appendChild(li);
    input.value = '';
    updateListPadding();
  }

}

// Event delegation: listen on parent, handle delete if clicked on .delete
itemList.addEventListener('click', function (e) {
  if (e.target.classList.contains('delete')) {
    e.target.parentElement.remove(); // Remove the <li> item
    updateListPadding();
  }
});

function updateListPadding() {
  if (itemList.children.length > 0) {
    itemList.style.padding = "10px";
  } else {
    itemList.style.padding = "0"; // reset when empty
  }
}