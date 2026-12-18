import { writeFile, mkdir} from "node:fs/promises"
import {
    calcularIngresosTotales,
    calcularUnidadesVendidas,
    agruparVentasPorProducto,
    obtenerProductoMasVendido,
    obtenerProductoMayorIngreso,
    agruparVentasPorCategoria,
} from "../services/analizador.js"

const RUTA_ARCHIVO = new URL("../../reports/reporte.json", import.meta.url)


export async function exportarReporte(ventas){
    
    await mkdir(new URL("../../reports/", import.meta.url), {
        recursive: true
    })

    const reporte = JSON.stringify({
        ingresosTotales: calcularIngresosTotales(ventas),
        unidadesVendidas: calcularUnidadesVendidas(ventas),
        productoMasVendido: obtenerProductoMasVendido(ventas),
        productoMayorIngreso: obtenerProductoMayorIngreso(ventas),
        ventasPorProducto: agruparVentasPorProducto(ventas),
        ventasPorCategoria: agruparVentasPorCategoria(ventas)
    }, 
    null, 
    4)

    await writeFile(RUTA_ARCHIVO, reporte, "utf8")
}