// FORMATEAR INPUT CON SEPARADORES
const salarioInput = document.getElementById('salario');
salarioInput.addEventListener('input', function () {
  let valor = this.value.replace(/[^\d]/g, '');
  if (valor) {
    this.value = parseFloat(valor).toLocaleString('es-SV');
  } else {
    this.value = '';
  }
});

// FUNCIÓN PARA CALCULAR
function calcularSalario() {
  let salario = salarioInput.value.replace(/[^\d]/g, '');
  salario = parseFloat(salario);

  if (isNaN(salario)) {
    alert("Por favor ingresa un salario válido.");
    return;
  }

  let afpTrabajador = salario * 0.0725;
  let afpPatron = salario * 0.0875;
  let isssTrabajador = salario * 0.03;
  if (isssTrabajador > 30) isssTrabajador = 30;
  let isssPatron = salario * 0.075;

  let descuentosTotales = afpTrabajador + isssTrabajador;
  let salarioLiquido = salario - descuentosTotales;

  document.getElementById('afpTrabajador').textContent = `-$${afpTrabajador.toLocaleString('es-SV', { minimumFractionDigits: 2 })}`;
  document.getElementById('afpPatron').textContent = `-$${afpPatron.toLocaleString('es-SV', { minimumFractionDigits: 2 })}`;
  document.getElementById('isssTrabajador').textContent = `-$${isssTrabajador.toLocaleString('es-SV', { minimumFractionDigits: 2 })}`;
  document.getElementById('isssPatron').textContent = `-$${isssPatron.toLocaleString('es-SV', { minimumFractionDigits: 2 })}`;
  document.getElementById('descuentosTotales').textContent = `-$${descuentosTotales.toLocaleString('es-SV', { minimumFractionDigits: 2 })}`;
  document.getElementById('salarioLiquido').textContent = `$${salarioLiquido.toLocaleString('es-SV', { minimumFractionDigits: 2 })}`;
}

// CALCULAR AL PRESIONAR BOTÓN
document.getElementById('calcular').addEventListener('click', calcularSalario);

// CALCULAR AL PRESIONAR ENTER
salarioInput.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    calcularSalario();
  }
});

// CAMBIO DE MODO OSCURO
document.getElementById('modo').addEventListener('click', () => {
  const body = document.body;
  const btn = document.getElementById('modo');
  body.classList.toggle('oscuro');
  if (body.classList.contains('oscuro')) {
    btn.textContent = "☀️ Activar Modo Claro";
  } else {
    btn.textContent = "🌙 Activar Modo Oscuro";
  }
});
