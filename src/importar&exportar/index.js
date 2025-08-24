import { getTitle, getAuthor } from './functions.js'
import { curso } from './objects.js'

const { nombre, autor } = curso

console.log(getTitle())
console.log(getAuthor('Nico Gasko'))
console.log(nombre)
console.log(autor)