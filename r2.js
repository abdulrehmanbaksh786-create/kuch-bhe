document.getElementById("registrationForm").addEventListener("submit", function (e) {
    e.preventDefault();
  
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const dob = document.getElementById("dob").value;
    const gpa = parseFloat(document.getElementById("gpa").value);
    const course = document.getElementById("course").value;
    const gender = document.querySelector('input[name="gender"]:checked')?.value;
  
    // Phone number validation: +CC followed by 10 digits
    const phoneRegex = /^\+\d{1,4}\s\d{10}$/;
    if (!phoneRegex.test(phone)) {
      alert("Please enter a valid phone number with country code (e.g., +91 9876543210).");
      return;
    }
  
    // GPA validation
    if (isNaN(gpa) || gpa < 0.1 || gpa > 4.0) {
      alert("Please enter a GPA between 0.1 and 4.0.");
      return;
    }
  
    if (!gender) {
      alert("Please select a gender.");
      return;
    }
  
    const resultDiv = document.getElementById("result");
    resultDiv.style.display = "block";
    resultDiv.innerHTML = `
      <h3>Registration Successful!</h3>
      <p><strong>Name:</strong> ${fullName}</p>
      <p><strong>Email:</strong> ${email}</p>
      <p><strong>Phone:</strong> ${phone}</p>
      <p><strong>DOB:</strong> ${dob}</p>
      <p><strong>GPA:</strong> ${gpa}</p>
      <p><strong>Course:</strong> ${course}</p>
      <p><strong>Gender:</strong> ${gender}</p>
    `;
  
    document.getElementById("registrationForm").reset();
  });
  document.getElementById("registrationForm").addEventListener("submit", function (e) {
