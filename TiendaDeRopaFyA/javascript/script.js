function cargarPagina() {
    var opcion = document.getElementById("menuCategorias").value;

    var iframe = document.getElementById("contenido");

    switch(opcion) {
        case "ninos":
            iframe.src = "paginas/ninos.html"
            break;
        case "ninas":
            iframe.src = "paginas/ninas.html"
            break;
        
        case "adol_hombre":
            iframe.src = "paginas/adol_hom.html"
            break;

        case "adol_mujer":
            iframe.src = "paginas/adol_mujer.html"
            break;

        case "hombre":
            iframe.src = "paginas/hombre.html"
            break;

        case "mujer":
            iframe.src = "paginas/mujer.html"
            break;

        case "mas":
            iframe.src = "paginas/mas.html"
            break;

        default:
            iframe.src = "";
    }
}
function mostrarInput(id) {
    let div = document.getElementById(id);
    
    if (div.style.display === "block") {
            div.style.display = "none";
        } else {
            div.style.display = "block";
        }
}

function calcularTotal(precio, descuento, idCantidad, idResultado) {
    let cantidad = document.getElementById(idCantidad).value;
    if (cantidad === "" || cantidad <=0) {
        alert("por favor ingrese una cantidad valida");
        return;
    }
     let subtotal = precio * cantidad;
     let total = subtotal - (subtotal * descuento);

        document.getElementById(idResultado).innerHTML = 
        "total a pagar: $" + total.toFixed(2);
}
    
