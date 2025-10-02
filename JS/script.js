document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("form-endereco");
  const cep = document.getElementById("cep");
  const logradouro = document.getElementById("logradouro");
  const numero = document.getElementById("numero");
  const uf = document.getElementById("uf");

  cep.addEventListener("input", (e) => {
    let valor = e.target.value.replace(/\D/g, "");
    if (valor.length > 5) {
      valor = valor.replace(/^(\d{5})(\d{0,3}).*/, "$1-$2");
    }
    e.target.value = valor;
  });

  uf.addEventListener("input", (e) => {
    e.target.value = e.target.value.toUpperCase();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const regexCEP = /^\d{5}-\d{3}$/;
    const regexNumero = /^\d+$/;
    const regexUF = /^[A-Z]{2}$/;

    if (!regexCEP.test(cep.value)) {
      alert("CEP inválido! Use o formato 00000-000.");
      return;
    }

    if (logradouro.value.trim().length < 5) {
      alert("Logradouro deve ter no mínimo 5 caracteres.");
      return;
    }

    if (!regexNumero.test(numero.value)) {
      alert("Número deve conter apenas dígitos.");
      return;
    }

    if (!regexUF.test(uf.value)) {
      alert("UF inválido! Digite apenas 2 letras maiúsculas (ex: SP, RJ, MG).");
      return;
    }

    alert("Endereço cadastrado com sucesso!");
    form.reset();
  });
});