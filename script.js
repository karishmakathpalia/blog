function addComment(event, commentSectionId) {
  event.preventDefault();
  
  const form = event.target;
  const name = form.querySelector('input').value.trim();
  const message = form.querySelector('textarea').value.trim();
  
  if (!name || !message) return;

  const commentList = document.getElementById(commentSectionId);
  const comment = document.createElement('p');
  comment.innerHTML = `<strong>${name}</strong>: ${message}`;
  commentList.appendChild(comment);

  form.reset();
}