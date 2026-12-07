# Frontend Mentor - Password generator app solution

This is a solution to the [Password generator app challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/password-generator-app-Mr8CLycqjh). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Frontend Mentor - Password generator app solution](#frontend-mentor---password-generator-app-solution)
	- [Table of contents](#table-of-contents)
	- [Overview](#overview)
		- [The challenge](#the-challenge)
		- [Screenshot](#screenshot)
		- [Links](#links)
	- [My process](#my-process)
		- [Built with](#built-with)
		- [What I learned](#what-i-learned)
		- [Continued development](#continued-development)
		- [Useful resources](#useful-resources)
	- [Author](#author)

## Overview
This challenge had more going on than its simple appearance suggested. I needed to style familiar form controls, including a range slider and checkboxes, and build the app’s two core features: generating a password based on the user’s options and estimating its strength.

The biggest CSS challenge was styling both the track and thumb of an <input type="range"> element. I used separate browser-specific pseudo-elements for Chrome, Edge, and Safari on one hand and Firefox on the other:

input[type="range"]::-webkit-slider-runnable-track
input[type="range"]::-webkit-slider-thumb
input[type="range"]::-moz-range-track
input[type="range"]::-moz-range-thumb

I also customized the checkboxes by hiding their default appearance and using a styled ::before pseudo-element.

The biggest JavaScript challenges were generating passwords and estimating their strength. I started with strength estimation because I already had an idea for generating passwords: use Math.random() to select characters from an array. While researching strength estimation, I found zxcvbn. Despite its unusual name, it was easy to add to the project. It looks for common patterns, estimates how many guesses it might take to crack a password, and returns a score from 0 (weakest) to 4 (strongest). I linked to the JavaScript file in the Useful Resources section and loaded it with a script tag in the document’s <head>, which let me call zxcvbn() directly from my code.

For password generation, I initially considered using Math.random() to select characters and a Fisher–Yates shuffle to mix them. But Math.random() is not suitable for generating passwords, so I turned to the Web Crypto API. My implementation shuffles the character pool before each selection, then uses crypto.getRandomValues() to choose an index. After selecting all the characters, it shuffles the password again using Math.random(). I expect, however, that if each index is already chosen uniformly and independently from the same pool, neither shuffle is needed.

### The challenge

Users should be able to:

- Generate a password based on the selected inclusion options
- Copy the generated password to the computer's clipboard
- See a strength rating for their generated password
- View the optimal layout for the interface depending on their device's screen size
- See hover and focus states for all interactive elements on the page

### Screenshot

- Desktop View ![screenshot](./assets/screenshots/screenshot-desktop.png)
- Desktop View with all active state objects showing their active state syling. Pointer cursors added in post editing.  ![screenshot](./assets/screenshots/screenshot-desktop-active.png)
- Desktop View with generated password copied to clipboard. ![screenshot](./assets/screenshots/screenshot-desktop-copied.png)
- Tablet View    
  ![screenshot](./assets/screenshots/screenshot-tablet.png)
- Tablet View with all active state objects showing their active state syling. Pointer cursors added in post editing.    
  ![screenshot](./assets/screenshots/screenshot-tablet-active.png)
- Tablet View with generated password copied to clipboard.   
  ![screenshot](./assets/screenshots/screenshot-tablet-copied.png)
- Mobile View  
  ![screenshot](./assets/screenshots/screenshot-mobile.png)
- Mobile View with all active state objects showing their active state syling. Pointer cursors added in post editing.  
  ![screenshot](./assets/screenshots/screenshot-mobile-active.png)
- Mobile View with generated password copied to clipboard.   
  ![screenshot](./assets/screenshots/screenshot-mobile-copied.png)


### Links

- Solution URL: [https://github.com/kkanit22/FEM-3-5-Password-generator-app](https://github.com/kkanit22/FEM-3-5-Password-generator-app)
- Live Site URL: [https://kkanit22.github.io/FEM-3-5-Password-generator-app/](https://kkanit22.github.io/FEM-3-5-Password-generator-app/)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- JavaScript
- Web Crypto API
- Fisher-Yates Shuffle
- zxcvbn.js

### What I learned

As noted in the Overview section, I learned quite a few new things in this challenge, both with css and with JavaScript. I also learned about cryptographic security in the context of modern web development. In particular I found that an rng can still be a pseudo rng with low overhead while providing sufficient entropy to be considered cryptographically secure. A little further research defined an rng as being cryptographically secure if there is no number of previously generated values that can allow mathematical prediction of the next generated number.

### Continued development

The main gains from this challenge are a better understanding of cryptographic security which I intend to carry forward into future projects if the need arises. I also intend to explore methods of removing modulo bias, and the necessity of the Fischer-Yates shuffles in the password generator.

### Useful resources

- [zxcvbn](https://github.com/dropbox/zxcvbn) - This is the source of the password strength algorithm I used to test the generated passwords.
- [MDN Crypto: getRandomValues() method](https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues) - This is the MDN documentation about the `crypto.getRandomValues()` instance method that was used to generate random numbers for this app.  
- [Wikipedia article: Cryptographically secure pseudorandom number generator](https://en.wikipedia.org/wiki/Cryptographically_secure_pseudorandom_number_generator) - I am not always a fan of citing Wikipedia, but this article provides some information about what distinguishes a cryptographically secure pseudo-random number generator and provides links to more reliable resources.

## Author

- Frontend Mentor - [@kkanit22](https://www.frontendmentor.io/profile/kkanit22)