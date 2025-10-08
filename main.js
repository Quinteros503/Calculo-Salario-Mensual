document.getElementById('calcular').addEventListener('click', function() {
    var salario = parseFloat(document.getElementById('salario').value);

    if (isNaN(salario)) {
        alert("Por favor ingresa un salario válido.");
        return;
    }

    // Calcular AFP y ISSS
    var afpTrabajador = salario * 0.0725;
    var afpPatron = salario * 0.0875;
    var isssTrabajador = salario * 0.03;
    if (isssTrabajador > 30) isssTrabajador = 30; // Límite legal ISSS
    var isssPatron = salario * 0.075;

    // Descuentos Totales
    var descuentosTotales = afpTrabajador + isssTrabajador;

    // Salario Líquido
    var salarioLiquido = salario - descuentosTotales;

    // Mostrar resultados
    document.getElementById('afpTrabajador').textContent = `-$${afpTrabajador.toFixed(2)}`;
    document.getElementById('afpPatron').textContent = `-$${afpPatron.toFixed(2)}`;
    document.getElementById('isssTrabajador').textContent = `-$${isssTrabajador.toFixed(2)}`;
    document.getElementById('isssPatron').textContent = `-$${isssPatron.toFixed(2)}`;
    document.getElementById('descuentosTotales').textContent = `-$${descuentosTotales.toFixed(2)}`;
    document.getElementById('salarioLiquido').textContent = `$${salarioLiquido.toFixed(2)}`;
});
