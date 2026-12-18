import { cargarVentas } from "../utils/csv.js"

const ventas = await cargarVentas()

export function calcularIngresosTotales(ventas){
    const total = ventas.reduce((acc, venta) => {
        return acc + (venta.precio * venta.cantidad)
    }, 0)

    return total
}


export function calcularUnidadesVendidas(ventas){
    const total = ventas.reduce((acc, venta) => {
        return acc + venta.cantidad
    }, 0)

    return total
}

export function agruparVentasPorProducto(ventas){
    const resultado = ventas.reduce((objAcumulador, venta) => {
        if (Object.hasOwn(objAcumulador, venta.producto)){
            objAcumulador[venta.producto].cantidad += venta.cantidad
            objAcumulador[venta.producto].ingresos += venta.precio * venta.cantidad
        }else {
            objAcumulador[venta.producto] = {
                cantidad: venta.cantidad,
                ingresos: venta.precio * venta.cantidad
            }
        }
        return objAcumulador

    }, {})

    return resultado
}

export function obtenerProductoMasVendido(ventas){
    const productos = Object.entries(agruparVentasPorProducto(ventas))

    const resultado = productos.reduce((acc, producto) => {

        if (acc === null){
            return producto
        }

        if (acc[1].cantidad < producto[1].cantidad) {
            acc = producto
        } 

        return acc
    }, null)

    return resultado === null ? null : resultado[0] 

}

export function obtenerProductoMayorIngreso(ventas){
    const productos = Object.entries(agruparVentasPorProducto(ventas))

    const resultado = productos.reduce((acc, producto) => {

        if (acc === null){
            return producto
        }

        if (acc[1].ingresos < producto[1].ingresos) {
            acc = producto
        } 

        return acc
    }, null)

    return resultado === null ? null : resultado[0] 
}

export function agruparVentasPorCategoria(ventas){

    const resultado = ventas.reduce((objAcc, venta) => {
        if (Object.hasOwn(objAcc, venta.categoria)){
            objAcc[venta.categoria].cantidad += venta.cantidad
            objAcc[venta.categoria].ingresos += venta.precio * venta.cantidad
        }else {
            objAcc[venta.categoria] = {
                cantidad: venta.cantidad,
                ingresos: venta.precio * venta.cantidad
            }
        }
        return objAcc

    }, {})

    return resultado

}

export function filtrarVentasPorFecha(ventas, fechaInicio, fechaFin){
    const resultado = ventas.filter(venta => {
        return venta.fecha >= fechaInicio && venta.fecha <= fechaFin
    })

    return resultado
}

console.log(ventas)


