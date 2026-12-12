exec(open('run').read())
for k in range(0,480,40):
 assert t.evaluate("""k=>{for(let i=k;i<k+40;i++){
 go('Akadémia',i)
 for(let m of [0,1]){
 practice(m)
 if(!trial.labels.every(Boolean))return false
 tryChoice(1)
 if(trial.step!==0||!$('tryAgain').textContent)return false
 for(let j=0;j<3;j++)$('trial').querySelector('[onclick="tryChoice('+j+')"]').click()
 if(!$('trial').textContent.includes('Mindhárom helyes'))return false
 }}return true}""",k)
assert not errors,errors
print('480 matching + 480 ordering sessions OK, including retries')
b.close();pw.stop()
