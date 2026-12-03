// ===== 1. DARK MODE =====
const themeBtn = document.querySelector("#theme-toggle");

// Show the right theme and icon, then remember it in localStorage
function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeBtn.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("theme", theme);
}

// When the page loads, use the saved theme (or light by default)
const savedTheme = localStorage.getItem("theme") || "light";
setTheme(savedTheme);

// When the button is clicked, switch the theme
themeBtn.addEventListener("click", function () {
  const current = document.documentElement.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

// ===== 2. SHARE MESSAGE (toast) =====
const toast = document.querySelector("#toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(toastTimer);
  // hide the message after 2 seconds
  toastTimer = setTimeout(function () {
    toast.classList.add("hidden");
  }, 2000);
}

// ===== 3. POST BUTTONS (like, comment, share) =====
// This function connects the buttons of ONE post. It works for old and new posts.
function setupPost(post) {
  const likeBtn = post.querySelector(".like-btn");
  const likeCount = post.querySelector(".like-count");
  const commentBtn = post.querySelector(".comment-btn");
  const commentCount = post.querySelector(".comment-count");
  const shareBtn = post.querySelector(".share-btn");
  const commentSection = post.querySelector(".comment-section");
  const commentList = post.querySelector(".comment-list");
  const commentInput = post.querySelector(".comment-input");
  const commentSubmit = post.querySelector(".comment-submit");

  // LIKE: add 1 or remove 1
  likeBtn.addEventListener("click", function () {
    let count = Number(likeCount.textContent);
    if (likeBtn.classList.contains("liked")) {
      likeBtn.classList.remove("liked");
      count = count - 1;
    } else {
      likeBtn.classList.add("liked");
      count = count + 1;
    }
    likeCount.textContent = count;
  });

  // COMMENT button: show or hide the comment box
  commentBtn.addEventListener("click", function () {
    commentSection.classList.toggle("hidden");
    if (!commentSection.classList.contains("hidden")) {
      commentInput.focus();
    }
  });

  // Add a new comment
  function addComment() {
    const text = commentInput.value.trim();
    if (text === "") return; // ignore empty comments

    const li = document.createElement("li");
    const name = document.createElement("b");
    name.textContent = "You";
    li.appendChild(name);
    li.appendChild(document.createTextNode(text));
    commentList.appendChild(li);

    commentCount.textContent = Number(commentCount.textContent) + 1;
    commentInput.value = "";
  }

  commentSubmit.addEventListener("click", addComment);
  commentInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter") addComment();
  });

  // SHARE: show a confirmation message
  shareBtn.addEventListener("click", function () {
    showToast("Post shared successfully!");
  });
}

// Connect all 5 posts that are already in the HTML
const allPosts = document.querySelectorAll(".post");
for (let i = 0; i < allPosts.length; i++) {
  setupPost(allPosts[i]);
}

// ===== 4. CREATE A NEW POST =====
const postInput = document.querySelector("#post-input");
const postBtn = document.querySelector("#post-btn");
const feed = document.querySelector("#feed");
const createBox = document.querySelector("#create-post");

function createPost() {
  const text = postInput.value.trim();
  if (text === "") {
    showToast("Please write something first.");
    return;
  }

  // Build a new post card
  const post = document.createElement("article");
  post.className = "post";
  post.innerHTML =
    '<div class="post-header">' +
    '<img class="avatar" src="images/me.svg" alt="Your profile picture">' +
    '<div><h3 class="post-name">You</h3><span class="post-time">Just now</span></div>' +
    "</div>" +
    '<p class="post-text"></p>' +
    '<div class="post-stats"><span><span class="like-count">0</span> likes</span>' +
    '<span><span class="comment-count">0</span> comments</span></div>' +
    '<div class="post-actions">' +
    '<button class="like-btn">👍 Like</button>' +
    '<button class="comment-btn">💬 Comment</button>' +
    '<button class="share-btn">↗ Share</button></div>' +
    '<div class="comment-section hidden"><ul class="comment-list"></ul>' +
    '<div class="comment-form"><input class="comment-input" type="text" placeholder="Write a comment...">' +
    '<button class="comment-submit primary-btn">Post</button></div></div>';

  // textContent keeps the user's text safe (no HTML injection)
  post.querySelector(".post-text").textContent = text;

  // Put the new post right after the create box (top of the feed)
  createBox.after(post);
  setupPost(post);

  postInput.value = "";
  showToast("Post published!");
}

postBtn.addEventListener("click", createPost);
postInput.addEventListener("keydown", function (event) {
  if (event.key === "Enter") createPost();
});

// Messenger icon is visual only - no JavaScript needed.
