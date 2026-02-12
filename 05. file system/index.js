import fs from 'fs/promises'
import path from 'path'
//create a directory 

const directoryName = await fs.mkdir('learningDir',{recursive:true})

console.log(`the directory has been created, ${directoryName}`)

//create the file in the directory 

const filePath = path.join(directoryName,'sample.txt')
console.log(filePath)

//ad come content to the file 
const content = "this is a sample content to the file"
await fs.writeFile(filePath,content)

//list the directory files here 

const files = await fs.readdir(directoryName)
console.log(`the files in the directory are ${files}`)
//append the content to the file 

const newContent = "\nthis is the new content to be added to the file"
await fs.appendFile(filePath,newContent)

//read the content of the file 
const fileContent  = await fs.readFile(filePath,'utf-8')
console.log(fileContent)

setTimeout(async()=>{
    await fs.rm(directoryName,{recursive:true,force:true})
},3000)