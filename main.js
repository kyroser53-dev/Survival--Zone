const {app,BrowserWindow}=require('electron');
app.whenReady().then(()=>{const w=new BrowserWindow({width:1280,height:720,fullscreenable:true,autoHideMenuBar:true,backgroundColor:'#0c1424',webPreferences:{contextIsolation:true}});w.loadFile('www/index.html');w.on('enter-html-full-screen',()=>{});});
app.on('window-all-closed',()=>app.quit());
