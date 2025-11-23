let verduras = ["cebolla", "papa", "repollo", "tomate"];

console.log("\nElementos mostrados con for")
for (let i = 0; i < verduras.length; i++) //Recorremos el arreglo con bucle for
{
    console.log("Posicion: " + i+ "| Valor = "+verduras[i])
}

console.log("\nElementos mostrados con for of")

for (verdura of verduras) { //Recorremos el arreglo con el bucle for of
    console.log(verdura);
}