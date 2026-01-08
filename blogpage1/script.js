
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("commentForm");
  const nameInput = document.getElementById("name");
  const commentInput = document.getElementById("comment");
  const commentList = document.getElementById("commentList");

  function createCommentItem(name, text) {
    const li = document.createElement("li");

    const strong = document.createElement("strong");
    strong.textContent = name + ": ";

    const span = document.createElement("span");
    span.textContent = text;

    li.appendChild(strong);
    li.appendChild(span);
    return li;
  }

 
  form.addEventListener("submit", (e) => {
    e.preventDefault(); 

    const name = nameInput.value.trim();
    const text = commentInput.value.trim();

   
    if (!name || !text) {
      alert("Please enter both your name and a comment.");
      return;
    }

st
    const item = createCommentItem(name, text);
    commentList.appendChild(item);

    nameInput.value = "";
    commentInput.value = "";
    nameInput.focus();
  });
});
