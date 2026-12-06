import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {execFileSync} from 'node:child_process';
import {createHash} from 'node:crypto';
import assert from 'node:assert/strict';
import { editorArchive } from './editor-archives.mjs';

const editor=process.argv[2], platform=process.platform, arch=process.arch;
assert(['vscode','vscodium','cursor'].includes(editor),'Select vscode, vscodium, or cursor');
const { version, url, extension: ext, sha256: expectedSha256 } = editorArchive(editor, platform, arch);
const root=path.join(process.env.RUNNER_TEMP||os.tmpdir(),'flintmark-editors',editor);
fs.mkdirSync(root,{recursive:true});
const archive=path.join(root,'download.'+ext), app=path.join(root,'app');fs.mkdirSync(app,{recursive:true});
execFileSync(platform==='win32'?'curl.exe':'curl',['--fail','--location','--retry','3','--silent','--show-error',url,'--output',archive],{stdio:'inherit',timeout:600000});
const sha256=createHash('sha256').update(fs.readFileSync(archive)).digest('hex');
assert.equal(sha256, expectedSha256, `Editor archive SHA-256 mismatch for ${editor}/${platform}-${arch}`);
const psEnv={...process.env};for(const key of Object.keys(psEnv))if(key.toLowerCase()==='psmodulepath')delete psEnv[key];
const ps=code=>execFileSync('powershell.exe',['-NoProfile','-NonInteractive','-EncodedCommand',Buffer.from("$ErrorActionPreference='Stop';"+code,'utf16le').toString('base64')],{stdio:'inherit',timeout:300000,env:psEnv});
const quote=value=>"'"+value.replaceAll("'","''")+"'";
if(ext==='tar.gz')execFileSync('tar',['-xzf',archive,'-C',app,...(editor==='vscode'?['--strip-components=1']:[])],{stdio:'inherit'});
else if(ext==='deb')execFileSync('dpkg-deb',['-x',archive,app],{stdio:'inherit'});
else if(ext==='zip'&&platform==='win32')ps(`Expand-Archive -LiteralPath ${quote(archive)} -DestinationPath ${quote(app)}`);
else if(ext==='zip')execFileSync('ditto',['-xk',archive,app],{stdio:'inherit'});
else if(ext==='exe')ps(`$sig=Get-AuthenticodeSignature ${quote(archive)};if($sig.Status -ne 'Valid'){throw 'Invalid editor installer signature'};$p=Start-Process -FilePath ${quote(archive)} -ArgumentList @('/VERYSILENT','/SUPPRESSMSGBOXES','/NORESTART','/SP-',${quote('/DIR="'+app+'"')},'/MERGETASKS=!runcode,!desktopicon,!quicklaunchicon,!addtopath') -Wait -PassThru;if($p.ExitCode -ne 0){throw "Installer exit $($p.ExitCode)"}`);
else {
  const mount=path.join(root,'mount');fs.mkdirSync(mount,{recursive:true});
  execFileSync('hdiutil',['attach',archive,'-readonly','-nobrowse','-mountpoint',mount],{stdio:'inherit'});
  try{execFileSync('ditto',[path.join(mount,'Cursor.app'),path.join(app,'Cursor.app')],{stdio:'inherit'});}finally{execFileSync('hdiutil',['detach',mount],{stdio:'inherit'});}
}
const names={vscode:platform==='darwin'?'Visual Studio Code.app/Contents/MacOS/Electron':platform==='win32'?'Code.exe':'code',vscodium:platform==='darwin'?'VSCodium.app/Contents/MacOS/Electron':platform==='win32'?'VSCodium.exe':'codium',cursor:platform==='darwin'?'Cursor.app/Contents/MacOS/Cursor':platform==='win32'?'Cursor.exe':'usr/share/cursor/cursor'};
let executable=path.join(app,names[editor]);
if(platform==='darwin'&&!fs.existsSync(executable)){
  const macos=path.dirname(executable), names=fs.readdirSync(macos).filter(n=>fs.statSync(path.join(macos,n)).isFile());assert.equal(names.length,1);executable=path.join(macos,names[0]);
}
assert(fs.existsSync(executable),'Editor executable was extracted');
const record={editor,version,platform,arch,url,sha256,executable};
fs.mkdirSync('out/acceptance',{recursive:true});fs.writeFileSync('out/acceptance/editor.json',JSON.stringify(record,null,2)+'\n');
if(process.env.GITHUB_ENV)fs.appendFileSync(process.env.GITHUB_ENV,`VSCODE_BIN=${executable}\nFLINTMARK_EDITOR=${editor}\n`);
console.log(JSON.stringify(record,null,2));
