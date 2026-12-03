# Facebook Homepage Clone with Dark Mode

## Project Overview

This project is a simple Facebook-style homepage clone created as part
of the **Trackpi Internship Technical Round** assignment.

The website recreates a social media news feed and includes a light/dark
mode toggle. It is built using only HTML, CSS, and vanilla JavaScript.

## Features

-   Single-column, centered news feed.
-   Facebook-inspired top navigation bar.
-   Search bar and navigation icons, including a Messenger icon.
-   At least five sample posts.
-   Each post includes a user name, timestamp, content, and Like,
    Comment, and Share buttons.
-   Simple text-post creation box.
-   Light mode and dark mode.
-   Theme preference saved in `localStorage`.
-   Responsive layout for desktop and mobile screens.

> The page uses a single-column feed. It does not include left or right
> sidebars or a separate landing page.

## Technologies Used

-   HTML5
-   CSS3
-   Vanilla JavaScript

No frameworks or libraries are used.

## Project Structure

``` text
facebook-clone/
├── index.html
├── style.css
├── script.js
├── images/
└── README.md
```

## How to Run the Project

1.  Download or clone this repository.

2.  Open the project folder in Visual Studio Code or another code
    editor.

3.  Open `index.html` in a web browser.

    You can also use the Live Server extension in Visual Studio Code if
    it is installed.

## How It Works

### Dark Mode

JavaScript changes the page theme when the theme button is clicked. The
selected theme is saved in the browser using `localStorage`, so it
remains selected after the page is refreshed.

### Like Button

Clicking Like updates the post's like count. Clicking it again removes
the like.

### Comment Button

The comment feature allows a user to enter a comment and display it
below the post.

### Share Button

The Share button displays a simple confirmation message.

### Create a Post

The post creation box allows a user to add a new text post to the feed.

## Challenges and Learning

While building this project, I practised:

-   Structuring a webpage with HTML.
-   Styling a centered feed using CSS and Flexbox.
-   Selecting and updating HTML elements with JavaScript.
-   Handling click events with `addEventListener`.
-   Saving and reading a theme preference with `localStorage`.
-   Making a webpage responsive for different screen sizes.

## Assignment Requirements

This project is intended to meet the Trackpi Internship Technical Round
requirements:

-   Recreate a Facebook-style homepage.
-   Display at least five posts.
-   Include a user name, timestamp, content, and interaction buttons on
    posts.
-   Provide a light/dark theme toggle.
-   Manage themes using CSS variables or classes.
-   Persist the selected theme.
-   Use only HTML, CSS, and JavaScript.
-   Include the source code in a public GitHub repository.
-   Include this README explaining the approach, challenges, and how to
    run the project.

## Author

Created as a beginner-level frontend practice project for the Trackpi
Internship Technical Round.
