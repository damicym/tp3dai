export async function getRandomProduct(){
    try {
        const res = await fetch('https://fakestoreapi.com/products')
        const products = await res.json()
        const randomIndex = Math.floor(Math.random() * products.length)
        return products[randomIndex]
    } catch (error) {
        console.error('Error al fetchear producto aleatorio:', error)
        throw error
    }
}