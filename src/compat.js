if(!Array.prototype.at)Object.defineProperty(Array.prototype,'at',{value:function(n){return this[n<0?this.length+n:n]}})
if(!String.prototype.replaceAll)String.prototype.replaceAll=function(a,b){return this.split(a).join(b)}
if(!window.structuredClone)window.structuredClone=x=>JSON.parse(JSON.stringify(x))
