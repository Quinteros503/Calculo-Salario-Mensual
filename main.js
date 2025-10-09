// Formatear automáticamente el input mientras se escribe
const salarioInput = document.getElementById('salario');

salarioInput.addEventListener('input', function() {
    let valor = this.value.replace(/[^\d]/g, ''); // quitar todo excepto números
    if (valor) {
        this.value = parseFloat(valor).toLocaleString('es-SV'); // agrega separadores de miles
    } else {
        this.value = '';
    }
});

document.getElementById('calcular').addEventListener('click', function() {
    let salario = salarioInput.value.replace(/[^\d]/g, ''); // quitar comas
    salario = parseFloat(salario);

    if (isNaN(salario)) {
        alert("Por favor ingresa un salario válido.");
        return;
    }

    // Calcular AFP y ISSS
    let afpTrabajador = salario * 0.0725;
    let afpPatron = salario * 0.0875;
    let isssTrabajador = salario * 0.03;
    if (isssTrabajador > 30) isssTrabajador = 30;
    let isssPatron = salario * 0.075;

    // Descuentos Totales
    let descuentosTotales = afpTrabajador + isssTrabajador;

    // Salario Líquido
    let salarioLiquido = salario - descuentosTotales;

    // Mostrar resultados con formato 1,000.00
    document.getElementById('afpTrabajador').textContent = `-$${afpTrabajador.toLocaleString('es-SV', {minimumFractionDigits: 2})}`;
    document.getElementById('afpPatron').textContent = `-$${afpPatron.toLocaleString('es-SV', {minimumFractionDigits: 2})}`;
    document.getElementById('isssTrabajador').textContent = `-$${isssTrabajador.toLocaleString('es-SV', {minimumFractionDigits: 2})}`;
    document.getElementById('isssPatron').textContent = `-$${isssPatron.toLocaleString('es-SV', {minimumFractionDigits: 2})}`;
    document.getElementById('descuentosTotales').textContent = `-$${descuentosTotales.toLocaleString('es-SV', {minimumFractionDigits: 2})}`;
    document.getElementById('salarioLiquido').textContent = `$${salarioLiquido.toLocaleString('es-SV', {minimumFractionDigits: 2})}`;
});
