import { addProduct, showProducts, getProductByName, getFancyProduct, createCSVProducts } from './libs/products.js'
import { getCurrentDateNTime, getFormattedDate } from './libs/date.js'
import { getRandomProduct } from './libs/fake_store.js'
import { analizeText, isPasswordValid } from './libs/str_analizer.js'

showProducts()

const randomFakeProduct = await getRandomProduct()
const newProduct = { nombre: randomFakeProduct.title, precio: randomFakeProduct.price }
await addProduct(newProduct)
console.log(`Producto agregado: ${getFancyProduct(newProduct)}`)

const foundProduct = await getProductByName(newProduct.nombre)
console.log(`${foundProduct ? `Producto encontrado: ${getFancyProduct(foundProduct)}` : 'Producto no encontrado'}`)

console.log(getCurrentDateNTime())
console.log(getFormattedDate('2024-06-01'))

await createCSVProducts()

let count = 0
const countInterval = setInterval(() => {
    if (count < 10) {
        console.log(`Contador: ${count}`)
        count++
    } else if (count === 10) {
        console.log(`Contador: ${count}`)
        console.log('Fin del contador')
        clearInterval(countInterval)
    }
}, 1 * 1000)

console.log(analizeText('hola soy dami y me gusta javascript'))
const isMyPasswordValid = isPasswordValid('Asdwasdwa123')
console.log(isMyPasswordValid ? 'Password válida' : 'Password inválida')