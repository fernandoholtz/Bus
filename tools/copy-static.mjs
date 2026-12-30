import { cpSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
const dist=join(process.cwd(),'dist');
mkdirSync(dist,{recursive:true});
for(const name of ['assets','data']) {
  if(!existsSync(name)) throw Error('Pasta ausente no build: '+name);
  cpSync(name,join(dist,name),{recursive:true,force:true});
}
console.log('Assets e dados copiados para dist/');
