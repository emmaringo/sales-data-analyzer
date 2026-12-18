import { cargarVentas } from "./utils/csv.js"
import {
    calcularIngresosTotales,
    calcularUnidadesVendidas,
    agruparVentasPorProducto,
    obtenerProductoMasVendido,
    obtenerProductoMayorIngreso,
    agruparVentasPorCategoria,
    filtrarVentasPorFecha
} from "./services/analizador.js"
import { exportarReporte } from "./utils/reportes.js"
import { createInterface } from "node:readline/promises";

const rl = createInterface({
    input: process.stdin,
    output: process.stdout
})

const ventas = await cargarVentas()

async function mostrarMenu(){
    let salir = false

    while (!salir){
        console.log(`===== SALES DATA ANALYZER =====
 
        1. Ver resumen general
        2. Ver ventas por producto
        3. Ver producto más vendido
        4. Ver producto con mayores ingresos
        5. Ver ventas por categoría
        6. Filtrar ventas por fechas
        7. Exportar reporte JSON
        0. Salir

        `)
        const opcion = (await rl.question("Seleccione una opcion: ")).trim()
        try{
            switch(opcion){
                case "1":
                    console.log("Ingresos totales: $", calcularIngresosTotales(ventas).toLocaleString("es-CO"))
                    console.log(`Unidades vendidas totales: ${calcularUnidadesVendidas(ventas)}`)
                    break

                case "2": 
                    console.table(agruparVentasPorProducto(ventas))
                    break
                
                case "3":
                    console.log("Producto más vendido: ", obtenerProductoMasVendido(ventas))
                    break
    
                case "4":
                    console.log("Producto con más ingresos: ", obtenerProductoMayorIngreso(ventas))
                    break
                
                case "5":
                    console.table(agruparVentasPorCategoria(ventas))
                    break
    
                case "6": 
                    const fechaInicio = await rl.question("Fecha inicial (YYYY-MM-DD): ")
                    const fechaFin = await rl.question("Fecha final (YYYY-MM-DD): ")

                    if (fechaInicio > fechaFin){
                        throw new Error("La fecha inicial no puede ser posterior a la final")
                    }

                    console.table(filtrarVentasPorFecha(ventas, fechaInicio, fechaFin))
                    break
    
                case "7": 
                    await exportarReporte(ventas)
                    console.log("Reporte exportado exitosamente")
                    break

                case "0":
                    console.log("Chau")
                    salir = true
                    break
                
                default:
                    console.log("Opción invalida")
    
            }
        } catch (error){
            console.error("Error:", error.message)
        }
    }
    rl.close()
}


await mostrarMenu()