import fs from 'fs'
import { readFile, writeFile } from 'fs/promises'
import { parse } from 'json2csv'

const dataPath = new URL('../data', import.meta.url)
const productsPath = new URL('../data/products.json', import.meta.url)
const csvPath = new URL('../data/products.csv', import.meta.url)

async function getProducts(){
    const raw = await readFile(productsPath, 'utf8')
    return JSON.parse(raw)
}

export async function addProduct(newProduct){
    const products = await getProducts()
    products.push(newProduct)
    await writeFile(productsPath, JSON.stringify(products, null, 2), 'utf8')
    return newProduct
}

export async function showProducts(){
    const products = await getProducts()
    console.log('Productos:')
    products.forEach(product => {
        console.log(getFancyProduct(product))
    })
    console.log('-----------------------------')
}

export function getFancyProduct(product){
    return `Producto: ${product.nombre}, Precio: ${product.precio}`
}

export async function getProductByName(name){
    const products = await getProducts()
    const foundProduct = products.find(product => product.nombre === name)
    return foundProduct
}

export async function createCSVProducts() {
    const products = await getProducts()
    const fields = Object.keys(products[0]) || []
    const opts = { fields }
    try {
        const csv = parse(products, opts)

        fs.writeFile(csvPath, csv, 'utf8', (err) => {
            if (err) {
                console.error('Error al escribir archivo CSV:', err)
            } else {
                console.log('CSV creado exitosamente')
            }
        })

    } catch (error) {
        console.error('Error al convertir JSON a CSV:', error)
    }
}