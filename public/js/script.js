(() => {
  'use strict';

  const forms = document.querySelectorAll('.needs-validation');

  Array.from(forms).forEach((form) => {
    form.addEventListener('submit', (event) => {

      if (!form.checkValidity()) {
        event.preventDefault();
        event.stopPropagation();
      }

      form.classList.add('was-validated');
    });
  });
})();

const taxSwitch = document.getElementById("tax-switch");

if (taxSwitch) {

    taxSwitch.addEventListener("change", () => {

        let taxInfos =
            document.querySelectorAll(".tax-info");

        taxInfos.forEach((info) => {

            if(info.style.display === "inline"){
                info.style.display = "none";
            } else {
                info.style.display = "inline";
            }

        });

    });

}