document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('accessible-form');
  
  if (!form) return;

  // Real-time input validation event hooks
  const inputs = form.querySelectorAll('input, textarea');
  inputs.forEach(input => {
    input.addEventListener('blur', () => {
      validateField(input);
    });
    input.addEventListener('input', () => {
      // Clear error classes smoothly if corrected during interaction
      if (input.classList.contains('invalid')) {
        validateField(input);
      }
    });
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault(); // Halt default processing for validation audit
    
    let firstInvalidField = null;
    let isValidForm = true;

    inputs.forEach(input => {
      const isCurrentFieldValid = validateField(input);
      if (!isCurrentFieldValid) {
        isValidForm = false;
        if (!firstInvalidField) {
          firstInvalidField = input;
        }
      }
    });

    const summaryBox = document.getElementById('form-summary');

    if (!isValidForm) {
      // Announce general status context using the accessibility alert buffer
      summaryBox.textContent = "Submission halted. The form contains syntax errors. Please inspect validation indicators.";
      summaryBox.classList.remove('visually-hidden');
      
      // Shift physical interaction focus safely to the first structural fault
      if (firstInvalidField) {
        firstInvalidField.focus();
      }
    } else {
      summaryBox.textContent = "Data verification success. Package transmitted successfully.";
      summaryBox.classList.remove('visually-hidden');
      summaryBox.style.color = "var(--success-color)";
      
      alert("Form validated successfully! Data ready for database staging.");
      form.reset();
    }
  });

  function validateField(field) {
    const errorSpan = document.getElementById(field.getAttribute('aria-describedby'));
    let isFieldValid = true;

    if (field.type === 'email') {
      // Standard architectural regex verification matrix
      const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
      isFieldValid = emailRegex.test(field.value.trim());
    } else if (field.tagName === 'TEXTAREA') {
      isFieldValid = field.value.trim().length > 0;
    } else {
      isFieldValid = field.value.trim().length >= 2;
    }

    if (!isFieldValid) {
      field.classList.add('invalid');
      field.setAttribute('aria-invalid', 'true');
      if (errorSpan) errorSpan.style.display = 'block';
      return false;
    } else {
      field.classList.remove('invalid');
      field.setAttribute('aria-invalid', 'false');
      if (errorSpan) errorSpan.style.display = 'none';
      return true;
    }
  }
});