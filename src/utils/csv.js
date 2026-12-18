import { readFile } from "node:fs/promises"

const RUTA_ARCHIVO = new URL("../../data/ventas.csv", import.meta.url)

export async function cargarVentas(){
    const contenidoVentas = await readFile(RUTA_ARCHIVO, "utf8")
    const lineas = contenidoVentas.trim().split(/\r?\n/)
    const registros = lineas.slice(1)

    const ventas = registros.map(registro => {
        const valores = registro.split(",")

        return {
            id: Number(valores[0]),
            fecha: valores[1],
            producto: valores[2],
            categoria: valores[3],
            cantidad: Number(valores[4]),
            precio: Number(valores[5])
        }
    })

    return ventas
}