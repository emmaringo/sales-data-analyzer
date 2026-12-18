# Sales Data Analyzer

Aplicación de consola desarrollada con JavaScript y Node.js que permite analizar datos de ventas almacenados en un archivo CSV y generar reportes en formato JSON.

Este proyecto fue creado para practicar JavaScript, el manejo de archivos y el procesamiento de datos.

## Funcionalidades

- Calcular los ingresos totales y las unidades vendidas.
- Agrupar ventas por producto y categoría.
- Identificar el producto más vendido y el que genera mayores ingresos.
- Filtrar ventas por un rango de fechas.
- Exportar un reporte en formato JSON.
- Interactuar con la aplicación mediante un menú en consola.

## Tecnologías utilizadas

- JavaScript
- Node.js
- Git y GitHub
- CSV y JSON como formatos de datos.

## Ejecución

Clonar el repositorio:

```bash
git clone https://github.com/emmaringo/sales-data-analyzer.git
cd sales-data-analyzer
```

Ejecutar la aplicación:

```bash
npm start
```

No requiere instalar dependencias externas.

## Estructura del proyecto

```text
sales-data-analyzer/
├── data/
│   └── ventas.csv
├── reports/
├── src/
│   ├── services/
│   │   └── analizador.js
│   ├── utils/
│   │   ├── csv.js
│   │   └── reportes.js
│   └── index.js
├── .gitignore
├── package.json
└── README.md
```

La carpeta `reports/` se crea automáticamente al exportar un reporte.

## Aprendizajes

Durante el desarrollo de este proyecto practiqué:

- Métodos de arrays como `map()`, `reduce()` y `filter()`.
- Lectura y escritura de archivos con Node.js.
- Funciones asíncronas.
- Manejo de objetos y procesamiento de datos.
- Organización del código en módulos.

El código fue escrito por mí, utilizando inteligencia artificial como apoyo para resolver dudas, comprender conceptos y revisar mi código.

## Screenshots 

### Menú principal

![Menú principal](screenshots/Menú%20principal.png)

### Resumen general

![Resumen general](screenshots/Resumen%20general%20de%20ventas.png)

### Ventas por producto

![Ventas por producto](screenshots/Tabla%20de%20ventas%20por%20producto.png)


## Autor

**Emmanuel Blandón**

[GitHub](https://github.com/emmaringo)