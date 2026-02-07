document.querySelectorAll('.space h4').forEach(button => {
  button.addEventListener('click', () => {
    const submenu = button.nextElementSibling;

    // Եթե արդեն բաց է, փակենք
    if (!submenu.classList.contains('hidden')) {
      submenu.classList.add('hidden');
      button.classList.remove('active');
    } else {
      // Եթե փակ է, բացենք, առանց մյուսները փակելու
      submenu.classList.remove('hidden');
      button.classList.add('active');
    }
  });
});
