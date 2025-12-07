document.addEventListener("DOMContentLoaded", () => {
  // 1. Get the toggle icon using the ID we added
  const toggleButton = document.getElementById("darkModeToggle");
  const body = document.body;

  // 2. Function to apply/remove the dark theme
  const toggleTheme = () => {
    body.classList.toggle("dark-theme");

    // Save the user's preference to local storage
    if (body.classList.contains("dark-theme")) {
      localStorage.setItem("theme", "dark");
    } else {
      localStorage.setItem("theme", "light");
    }
  };

  // 3. Apply stored theme on page load
  const storedTheme = localStorage.getItem("theme");
  if (storedTheme === "dark") {
    body.classList.add("dark-theme");
  }

  // 4. Attach the event listener to the heart icon
  toggleButton.addEventListener("click", toggleTheme);
});
