const path = require('path')

//get the path of the current file 
const currentDir = path.dirname(__filename)
console.log(`the current directory is ${currentDir}`)

//load the file name of the current file 
const fileName = path.basename(__filename)
console.log(`the name of the file is ${fileName}`)

//load the file extension of the current file
const fileExtenstion = path.extname(__filename)
console.log(`the file extension is ${fileExtenstion}`)

//join the path of the current directory with the file name to get the full path of the current file 
const fullPath = path.join(currentDir,fileName)
console.log(`the full path of the current file is ${fullPath}`)

//normalize the path
const normalizePath = path.normalize(fullPath)
console.log(`the normalized path is ${normalizePath}`)

//parse the path
const parsedPath = path.parse(fullPath)
console.log(`the parsed path is ${JSON.stringify(parsedPath)}`)

module.exports.greet = ()=>{
    console.log('hello there james')
}