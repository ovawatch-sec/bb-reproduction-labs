"use strict";

// Match examples to the address participants used to open this lab.
document.querySelectorAll("[data-origin]").forEach((example) => {
  example.textContent = example.textContent.replaceAll("__ORIGIN__", location.origin);
});
