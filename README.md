# Facebook News Feed Clone with Dark Mode

A simple single-column Facebook-style news feed built with only **HTML, CSS and Vanilla JavaScript**.
No frameworks, no libraries, no internet needed.

## How to run

2. Double-click `index.html` (opens in your browser).

## Project structure
```
facebook-clone/
  index.html   -> page structure
  style.css    -> design, colors, dark mode, responsive layout
  script.js    -> dark mode, like, comment, share, new post
  images/      -> profile pictures and post images (SVG)
  README.md
```

## Features
- Top bar: logo, search, Home, Messenger (visual only), Notifications, Profile, dark mode button
- One centered feed (max width 600px). No sidebars.
- "What's on your mind?" box creates new text posts
- 5 sample posts (name, picture, time, text, optional image, Like / Comment / Share)
- Like toggles (+1 / -1), comments can be added, Share shows a message
- Dark / light theme using CSS variables, saved in `localStorage`
- Responsive for desktop and mobile

---

# Explanation in simple English

## HTML (index.html)
- `<header class="navbar">` is the top bar. It has the logo, search `<input>` and 5 icon `<button>`s.
- `<main class="feed">` holds everything in one column.
- The create-post box is a `<section>` with an `<input>` and a Post button.
- Each post is an `<article class="post">`. Inside: header (picture, name, time), text, optional `<img>`, counts, and three buttons.
- Each post also has a hidden comment section (`class="hidden"`) that appears when you press Comment.
- The `toast` div is the small message shown when you share.
- `<script src="script.js">` is at the bottom so the page loads first.

## CSS (style.css)
- **CSS variables** (`--bg`, `--card`, `--text`, ...) are defined in `:root` for light mode. The `[data-theme="dark"]` block gives them new values. Everything uses `var(--name)`, so changing the theme changes the whole page.
- **Flexbox** is used in the navbar, the feed (`flex-direction: column`), post header and action buttons.
- `max-width: 600px; margin: 0 auto;` keeps the feed centered.
- `border-radius` and `box-shadow` make the rounded cards.
- `@media (max-width: 600px)` makes the navbar smaller on phones.

## JavaScript (script.js)
1. **Dark mode:** `setTheme()` sets `data-theme` on `<html>` and saves it with `localStorage.setItem`. On load, `localStorage.getItem` restores it.
2. **Toast:** `showToast()` shows a message and hides it after 2 seconds with `setTimeout`.
3. **setupPost(post):** connects the Like, Comment and Share buttons of one post using `addEventListener`.
   - Like: if already liked, count -1, else count +1.
   - Comment: shows/hides the comment box; adds a new `<li>` comment.
   - Share: shows "Post shared successfully!".
4. **createPost():** reads the input, builds a new post, puts it at the top, and calls `setupPost` so its buttons also work.

---

# മലയാളത്തിൽ വിശദീകരണം (Explanation in Malayalam)

## HTML (index.html)
- `<header class="navbar">` ആണ് മുകളിലെ ബാർ. ലോഗോ, സെർച്ച് ബോക്സ്, 5 ഐക്കൺ ബട്ടണുകൾ എന്നിവ ഇതിലുണ്ട്.
- `<main class="feed">` എല്ലാ പോസ്റ്റുകളെയും ഒറ്റ കോളത്തിൽ സൂക്ഷിക്കുന്നു.
- പോസ്റ്റ് ഉണ്ടാക്കാനുള്ള ബോക്സിൽ ഒരു `<input>` ഉം Post ബട്ടണും ഉണ്ട്.
- ഓരോ പോസ്റ്റും ഒരു `<article class="post">` ആണ്. അതിനുള്ളിൽ പ്രൊഫൈൽ ചിത്രം, പേര്, സമയം, ടെക്സ്റ്റ്, ചിത്രം (ഓപ്ഷണൽ), Like / Comment / Share ബട്ടണുകൾ എന്നിവയുണ്ട്.
- Comment ബട്ടൺ അമർത്തുമ്പോൾ മാത്രം കമന്റ് ബോക്സ് കാണിക്കും (`hidden` ക്ലാസ് മാറ്റിയാണ് ഇത് ചെയ്യുന്നത്).
- Share ചെയ്യുമ്പോൾ ചെറിയ സന്ദേശം കാണിക്കാനാണ് `toast` div.
- `script.js` താഴെ കൊടുത്തിരിക്കുന്നു; പേജ് ആദ്യം ലോഡ് ആകാൻ വേണ്ടിയാണിത്.

## CSS (style.css)
- **CSS variables** (`--bg`, `--card`, `--text` തുടങ്ങിയവ) `:root`-ൽ ലൈറ്റ് മോഡിനായി നൽകി. `[data-theme="dark"]` ഭാഗത്ത് അതേ വേരിയബിളുകൾക്ക് ഡാർക്ക് നിറങ്ങൾ നൽകി. എല്ലായിടത്തും `var(--name)` ഉപയോഗിക്കുന്നതിനാൽ തീം മാറ്റിയാൽ മുഴുവൻ പേജും മാറും.
- **Flexbox** നാവ്ബാർ, ഫീഡ്, പോസ്റ്റ് ഹെഡർ, ആക്ഷൻ ബട്ടണുകൾ എന്നിവയിൽ ഉപയോഗിച്ചു.
- `max-width: 600px; margin: 0 auto;` ഫീഡിനെ നടുവിൽ നിർത്തുന്നു.
- `border-radius`, `box-shadow` എന്നിവ കാർഡുകൾക്ക് വൃത്താകൃതിയും നിഴലും നൽകുന്നു.
- `@media (max-width: 600px)` മൊബൈലിൽ നാവ്ബാർ ചെറുതാക്കുന്നു.

## JavaScript (script.js)
1. **ഡാർക്ക് മോഡ്:** `setTheme()` `<html>`-ൽ `data-theme` സെറ്റ് ചെയ്യുകയും `localStorage.setItem` ഉപയോഗിച്ച് സേവ് ചെയ്യുകയും ചെയ്യുന്നു. പേജ് റിഫ്രഷ് ചെയ്യുമ്പോൾ `localStorage.getItem` ഉപയോഗിച്ച് തീം തിരികെ കൊണ്ടുവരുന്നു.
2. **Toast:** `showToast()` സന്ദേശം കാണിക്കുകയും `setTimeout` ഉപയോഗിച്ച് 2 സെക്കൻഡിന് ശേഷം മറയ്ക്കുകയും ചെയ്യുന്നു.
3. **setupPost(post):** ഒരു പോസ്റ്റിലെ Like, Comment, Share ബട്ടണുകളെ `addEventListener` ഉപയോഗിച്ച് ബന്ധിപ്പിക്കുന്നു.
   - Like: ഇതിനകം ലൈക്ക് ചെയ്തെങ്കിൽ എണ്ണം 1 കുറയും, ഇല്ലെങ്കിൽ 1 കൂടും.
   - Comment: കമന്റ് ബോക്സ് കാണിക്കുക/മറയ്ക്കുക, പുതിയ കമന്റ് `<li>` ആയി ചേർക്കുക.
   - Share: "Post shared successfully!" എന്ന സന്ദേശം കാണിക്കുന്നു.
4. **createPost():** ഇൻപുട്ടിലെ ടെക്സ്റ്റ് എടുത്ത് പുതിയ പോസ്റ്റ് ഉണ്ടാക്കി ഏറ്റവും മുകളിൽ ചേർക്കുന്നു. തുടർന്ന് `setupPost` വിളിക്കുന്നതിനാൽ പുതിയ പോസ്റ്റിലെ ബട്ടണുകളും പ്രവർത്തിക്കും.

---

# 15 Technical Interview Questions and Answers

**1. Why did you use CSS variables for dark mode?**
Colors are written once as variables (`--bg`, `--text`). Dark mode only overrides the variable values, so I do not repeat any CSS. It is easy to maintain.

**2. How does the theme stay after refresh?**
When the toggle is clicked I call `localStorage.setItem("theme", theme)`. On page load I read it with `localStorage.getItem("theme")` and apply it.

**3. What is localStorage? How is it different from sessionStorage?**
Both store key-value text in the browser. localStorage stays until it is cleared. sessionStorage is deleted when the tab is closed.

**4. How does the like button work?**
It toggles a `liked` class. If the class is present, I remove it and subtract 1; otherwise I add it and add 1. The count is read with `Number()` from the page.

**5. What is `addEventListener`, and why use it instead of inline `onclick`?**
It attaches a function to an event such as `click`. It keeps JavaScript out of HTML and allows several listeners on one element.

**6. Difference between `querySelector` and `querySelectorAll`?**
`querySelector` returns the first matching element. `querySelectorAll` returns all matching elements as a list.

**7. How did you make the layout single-column and centered?**
The `.feed` has `max-width: 600px` and `margin: 0 auto`. It is a flex container with `flex-direction: column` and a `gap`.

**8. What is Flexbox?**
A CSS layout system for arranging items in a row or column. Useful properties: `display: flex`, `justify-content`, `align-items`, `gap`, `flex`.

**9. How is the site responsive?**
A flexible width (`max-width`, not fixed width), `box-sizing: border-box`, `object-fit` on images, the viewport meta tag, and a `@media (max-width: 600px)` block.

**10. Why is the viewport meta tag important?**
Without it, phones show the page as a zoomed-out desktop page. It makes the page width match the device width.

**11. How do new posts get working buttons?**
New elements created later do not have listeners. So I put the listener code in `setupPost(post)` and call it for every old post and every new post.

**12. Why use `textContent` instead of `innerHTML` for user text?**
`innerHTML` can run HTML or scripts typed by a user (XSS). `textContent` treats everything as plain text, so it is safe.

**13. How does the comment section show and hide?**
A `.hidden` class has `display: none`. The Comment button uses `classList.toggle("hidden")`.

**14. What is the difference between `px`, `%`, and `rem`/`em`?**
`px` is a fixed size, `%` is relative to the parent, and `rem`/`em` are relative to font size. Relative units help responsive design.

**15. What would you improve next?**
Save posts and comments in localStorage, add image upload, delete/edit posts, login with a backend, and better accessibility (labels, keyboard focus styles).
