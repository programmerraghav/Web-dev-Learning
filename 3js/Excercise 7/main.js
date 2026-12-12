import fs from "fs/promises";
import fsn from "fs";
import path from "path";

let __dirname = 'C:\\Users\\goyal\\Downloads';
let items = await fs.readdir(__dirname);

for (const item of items) {
    let ext = item.split('.')[item.split('.').length -1];
    if(ext != 'js' && ext != 'json' && item.split('.').length > 1){
        if(fsn.existsSync(path.join(__dirname ,ext))){
            await fs.rename(path.join(__dirname, item), path.join(__dirname, ext, item));
        } else {
            await fs.mkdir(ext);
            await fs.rename(path.join(__dirname, item), path.join(__dirname, ext, item));
        }
    }
}