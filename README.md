# CSE 134B - Homework 6

## Portfolio Capstone

This portfolio demonstrates my coursework, projects, and interests using HTML, CSS, JavaScript, Web Components, and Eleventy.

## Links

- [GitHub Repository](https://github.com/AndrewOnline69/cse13b-HW6)
- [Deployed Portfolio](https://andrew-cse134b-hw6.netlify.app/)
- [Coursework Collection](https://andrew-cse134b-hw6.netlify.app/work/)
- [Web Component](https://andrew-cse134b-hw6.netlify.app/work/personal-portfolio/)

## Build and Preview Instructions

Node.js version: INSERT_VERSION_HERE

Install dependencies:

`npm ci`

Build the website:

`npx @11ty/eleventy`

Preview the website:

`npx @11ty/eleventy --serve`

Open http://localhost:8080 in a browser.

The generated website is located in the `_site` directory.

## Rebuild Checks

### Part 1 - Shared Layout

The shared layout is located in `src/_includes/base.njk`.

Editing the shared footer and rebuilding updates the following pages:

- [Home](https://andrew-cse134b-hw6.netlify.app/)
- [About](https://andrew-cse134b-hw6.netlify.app/about/)
- [Coursework](https://andrew-cse134b-hw6.netlify.app/work/)

### Part 2 - Generated Collection

The project data is stored in `src/_data/projects.json`.

The collection index is generated using `src/work.html`, and individual project pages are generated using `src/project-detail.njk`.

Adding the Personal Portfolio entry to the JSON file and rebuilding automatically generates a new detail page and updates the collection index.

- [Collection Index](https://andrew-cse134b-hw6.netlify.app/work/)
- [New Project Detail Page](https://andrew-cse134b-hw6.netlify.app/work/personal-portfolio/)

## Portfolio Walkthrough

### Question 1 - Visitor Task and Design Decisions

My portfolio is intended for recruiters, other students, and people interested in my coursework and projects. One task a visitor might want to accomplish is learning about my programming experience.

Starting from the homepage, visitors can click Coursework and select a project to learn more about it. On the Personal Portfolio project page, visitors can also view live GitHub repository information.

I placed the GitHub Web Component on this page because the repository information is directly related to the project. Visitors can view the primary programming language, default branch, and last code push without leaving the website.

The main source files are:

- `src/_includes/base.njk` - Shared layout, navigation, and footer.
- `src/_data/projects.json` - Project content.
- `src/work.html` - Coursework collection index.
- `src/project-detail.njk` - Individual project page template.
- `src/github-panel.js` - GitHub Web Component.

Eleventy generates the HTML pages at build time. In the browser, JavaScript fetches repository information, updates the component, and saves the visitor's display preference using localStorage.

[Personal Portfolio Project](https://andrew-cse134b-hw6.netlify.app/work/personal-portfolio/)

### Question 2 - Testing and Failure Recovery

When the API request succeeds, the GitHub Web Component displays the repository name, primary language, last code push, default branch, and visibility.

When the network connection is disabled and the Refresh Data button is pressed, the component displays an error message and changes the button to Retry.

After restoring the network connection and pressing Retry, the repository information loads again without refreshing the entire webpage.

When JavaScript is disabled, visitors can still read the project description, view the skills used, and navigate between pages. A noscript message provides a direct link to the GitHub repository.

The fetch request, error handling, and retry behavior are implemented in `src/github-panel.js`. The noscript fallback is located in `src/project-detail.njk`.

### Question 3B - Fetch and Error Handling

The fetch() function does not automatically reject its promise when the server returns an HTTP error such as 404. This is because the browser successfully received an HTTP response.

In `src/github-panel.js`, I check the response using:

```js
if (!response.ok) {
    throw new Error(`HTTP error: ${response.status}`);
}
```

Throwing an error causes execution to move to the catch block. The component then displays an error message and changes the Refresh Data button to Retry.

This allows visitors to understand that the request failed and gives them a way to try again.

### Question 4A - The API Is Frequently Unavailable

If the GitHub API frequently becomes unavailable, I would cache the most recent successful response using localStorage.

I would modify `src/github-panel.js` to save the repository information and the time it was retrieved whenever a request succeeds.

If a future request fails, the component would display the previously saved information with a message explaining that the information may be outdated. It would also display the last successful update time and provide a Retry button.

If no saved information exists, the component would display the original error message and GitHub repository link.

The benefit is that visitors can still access useful information when the API is unavailable. The tradeoff is that cached information may no longer be accurate, and the component would require additional storage and error-handling logic.

I would test this by successfully loading the component, disabling the network, and checking whether the saved information appears. I would also clear localStorage and repeat the test to verify that the component handles missing cached data correctly. Finally, I would restore the connection and verify that the cached information updates.

### Question 5 - Evaluate an AI Code Review

![AI Code Review](ai-review.webp)

The AI identified that my updateMode() method improves maintainability by centralizing the logic for controlling the visibility of the details section. Both connectedCallback() and attributeChangedCallback() reuse this method instead of duplicating code.

The AI recommended adding a defensive check to ensure that the details element exists before modifying its hidden property. This would prevent runtime errors if another developer changes the component's HTML structure.

In my `src/github-panel.js` file, the constructor initializes the shadow DOM and creates the details element. Therefore, the element should already exist when updateMode() is called. However, the recommendation could still be useful if the component is modified in the future.

I would revise the recommendation by adding the defensive check along with a console warning. Silently returning could make debugging more difficult if the missing element is caused by a mistake.

Before implementing this change, I would test the following:

- Switching between Compact and Expanded modes.
- Restoring the saved mode after refreshing the page.
- Removing the mode attribute to verify the default behavior.
- Temporarily removing the details element to verify that no runtime error occurs and a warning appears.

This would improve the component's reliability while maintaining its existing behavior.
