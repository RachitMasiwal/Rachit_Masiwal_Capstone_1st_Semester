document.addEventListener("DOMContentLoaded", () => {
  const loginForm = document.getElementById("loginForm");
  const userEmailInput = document.getElementById("userEmail");

  if (!loginForm) {
    console.error(
      "Login Error: Could not find form element with ID 'loginForm'."
    );
    return;
  }

  if (!userEmailInput) {
    console.error(
      "Login Error: Could not find input element with ID 'userEmail'."
    );
    return;
  }

  // Attach the submission handler to the form
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Stop the page from reloading

    const userEmail = userEmailInput.value;

    // 3. Define the data object to store
    const userData = {
      email: userEmail,
      loginTime: new Date().toLocaleString(),
      isLoggedIn: true,
    };

    // 4. Store the data and log success
    try {
      localStorage.setItem("currentUserData", JSON.stringify(userData));
      console.log(
        "✅ SUCCESS! Login information stored in localStorage.",
        userData
      );
      console.log(
        'You can now see the "currentUserData" key in the Application -> Local storage tab.'
      );

      // Optional: Redirect the user after successful storage
      // window.location.href = 'index.html';
    } catch (e) {
      console.error("Error storing data in localStorage:", e);
      alert("Login failed: Could not store session data.");
    }
  });
});
