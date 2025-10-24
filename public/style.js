// Example usage
import styles from './styles.js';

// Using a class on a button
const button = document.createElement('button');
button.className = styles.buttonBrand; // maps to "buttonBrand-24ECS3"
button.innerText = "Click Me!";
document.body.appendChild(button);

// Using a responsive breakpoint
if (window.innerWidth >= parseInt(styles.bigMin)) {
  console.log("Screen is at least 1280px wide");
}
