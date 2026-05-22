## 1. How to run

### Local Run

Option 1:
Open `index.html` directly in any modern browser.

Option 2:
Use VS Code Live Server:

1. Install VS Code
2. Install Live Server extension
3. Open project folder
4. Right click `index.html`
5. Select `Open with Live Server`

No additional dependencies or installations are required.

### Deployment

Can be deployed using:

- Vercel
- Netlify
- GitHub Pages

---

## 2. Stack & design choices

I selected Vanilla HTML, CSS, and JavaScript because the project requirements are focused on browser interaction, timing logic, responsiveness, and UI polish rather than large-scale application architecture. Using vanilla technologies keeps the project lightweight, dependency-free, and easy to run on any machine.

### Design Decision 1

The timer display was intentionally designed to occupy a large portion of the viewport using:

```css
font-size: clamp(4rem, 12vw, 8rem);

## 3. Responsive & accessibility

### Responsive Behavior

On a 360px-wide phone:

* Layout switches to a single column
* Buttons stack vertically
* Timer scales down using responsive typography
* Input controls become full width

On a 1440px laptop:

* Timer and history appear side-by-side
* Large whitespace improves readability
* Timer remains visually centered and dominant

### Accessibility Consideration Implemented

Buttons use strong color contrast and large click targets for improved usability and accessibility.

The timer also uses semantic HTML and readable typography for easier visibility.

### Accessibility Consideration Skipped

I did not implement advanced screen reader announcements for timer state changes such as automatic mode transitions.

With another iteration, I would add ARIA live regions so screen readers announce when focus and break sessions start or end.

---

## 4. AI usage

I used ChatGPT for:

* Brainstorming UI structure
* Improving timer state logic
* Generating initial CSS layout ideas
* Reviewing responsive behavior
* Writing documentation drafts

One specific improvement I made to AI-generated output:

The initial AI-generated layout used fixed-width button groups and static timer sizing. I replaced that approach with:

```css
font-size: clamp(4rem, 12vw, 8rem);
```

and flexible wrapping button controls.

This improved responsiveness significantly because the timer now scales smoothly across screen sizes and buttons wrap naturally instead of overflowing on narrow devices.

---

## 5. Honest gap

One area that still needs improvement is animation polish.

Currently, the mode transitions are functional but relatively simple. With another day, I would add:

* Smooth animated countdown transitions
* Circular timer progress visualization
* More satisfying session-complete effects
* Optional desktop notifications
* Keyboard shortcuts for controls

These additions would make the timer feel more immersive and production-ready.