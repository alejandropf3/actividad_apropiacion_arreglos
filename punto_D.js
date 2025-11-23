let arreglo = [pelota = { material: "Cuero", color: "Amarillo y azul", medidas: "65-67 Cm"},
    cama = { material: "Madera", medidas: "90 Cm - 190 Cm", precio: "$800.000 COP"},
    camara = { marca: "SONY", material: "Policarbonato", lente: " 16-50 mm"}]; //creamos el arreglo

    
for ( elemento of arreglo) { //mostramos una caracteristica con for of
    alert("Material: "+elemento.material)
}
