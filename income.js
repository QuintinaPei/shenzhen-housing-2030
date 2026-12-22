(()=>{
const list=[["南山", "后海", 17], ["南山", "科技园", 15], ["南山", "西丽", 17], ["南山", "前海", 15], ["南山", "华侨城", 14], ["南山", "蛇口", 13], ["南山", "南山中心区", 9], ["南山", "南油", 7], ["南山", "南头", 6], ["福田", "香蜜湖", 16], ["福田", "福田中心区", 13], ["福田", "农科中心", 13], ["福田", "竹子林", 10], ["福田", "车公庙", 12], ["福田", "景田", 11], ["福田", "石厦", 9], ["福田", "莲花", 9], ["福田", "笔架山", 11], ["福田", "梅林", 10], ["福田", "上下沙", 10], ["福田", "八卦岭", 6], ["福田", "华强", 6], ["福田", "新洲", 6], ["福田", "皇岗", 7], ["福田", "上步", 5], ["福田", "保税区", 5], ["宝安", "宝安中心区", 14], ["宝安", "新安", 11], ["宝安", "西乡", 9], ["宝安", "石岩", 6], ["宝安", "福永", 3], ["宝安", "沙井", 1], ["宝安", "松岗", 0], ["光明", "光明", 11], ["光明", "公明", 3], ["罗湖", "银湖", 3], ["罗湖", "笋岗", 6], ["罗湖", "蔡屋围", 5], ["罗湖", "翠竹", 2], ["罗湖", "莲塘", 2], ["罗湖", "洪湖", 1], ["罗湖", "黄贝岭", 0], ["罗湖", "水库", -1], ["罗湖", "布心", -1], ["罗湖", "东门", -4], ["罗湖", "宝安南", -3], ["罗湖", "人民南", -2], ["罗湖", "泥岗", 0], ["龙华", "民治", 6], ["龙华", "龙华", 1], ["龙华", "观澜", -2], ["龙华", "大浪", -3], ["龙岗", "坂田", 8], ["龙岗", "龙岗中心城", 3], ["龙岗", "布吉", -1], ["龙岗", "横岗", -2], ["龙岗", "平湖", -2], ["龙岗", "坪地", -6], ["坪山", "坪山", 2], ["坪山", "坑梓", -5], ["盐田", "沙头角", -3], ["盐田", "梅沙", -6], ["盐田", "盐田港", -9], ["大鹏新区", "葵涌", -2], ["大鹏新区", "大鹏", -6], ["大鹏新区", "南澳", -7], ["龙岗", "大运", 8], ["龙岗", "龙城", 3], ["龙华", "红山", 8], ["龙华", "深圳北站", 6], ["光明", "光明科学城", 13], ["光明", "凤凰城", 11], ["坪山", "坪山中心", 4], ["坪山", "石井", -4], ["南山", "粤海", 15], ["南山", "深圳湾", 16], ["南山", "桂湾", 15], ["福田", "百花", 10], ["深汕", "鹅埠", 1], ["深汕", "小漠", -5], ["龙岗", "布吉·大芬", 1]];
const $=k=>document.getElementById('ai-'+k),signed=(v,n=1)=>(v>0?'+':'')+v.toFixed(n)+'%',rate=k=>+$(k).value;
const home=(g,r)=>Math.pow(1+g/100,4)*.92*(1+r/100),base=home(4,0);
const cases=[['原预测',4,0],['收入放缓',2,0],['放缓且少借款',2,-5],['收入加快增长',5,0]];
$('area').innerHTML=list.map(([d,n],i)=>'<option value="'+i+'">'+d+' · '+n+'</option>').join('');
$('area').value=list.findIndex(v=>v[1]==='布吉·大芬');
function paint(){
 const g=rate('g'),r=rate('r'),[d,n,p]=list[rate('area')],k=home(g,r),local=x=>(1+p/100)*x/base;
 const point=(1/(.92*(1+r/100)))**.25-1;
 $('og').textContent=signed(g);$('or').textContent=signed(r);
 for(const [id,v] of [['city',k],['local',local(k)]]){
 $(id).textContent=signed((v-1)*100);$(id).className=v<1?'loss':''
 }
 $('ref').textContent='原预测 +7.6%　·　2030 年指数 '+(100*k).toFixed(1);
 $('old').textContent='原预测 '+signed(p)+'　·　同样压力下的模拟值';
 $('msg').textContent='按当前房价收入比假设，深圳房价持平所需的收入年增速约为 '+signed(point*100,2)+'。当前增速'+(g>=100*point?'高于或等于':'低于')+'这一水平。';
 $('table').innerHTML='<table><thead><tr><th>情景</th><th>收入年增速</th><th>估值额外变化</th><th>深圳</th><th>'+n+'</th></tr></thead><tbody>'+cases.map(([name,x,y],i)=>{
 const v=home(x,y),on=g===x&&r===y;
 $('cases').children[i].setAttribute('aria-pressed',String(on));
 return '<tr'+(on?' style="background:#e9f4ee"':'')+'><td>'+name+'</td><td>'+signed(x)+'</td><td>'+signed(y)+'</td><td>'+signed(100*(v-1))+'</td><td>'+signed(100*(local(v)-1))+'</td></tr>'
 }).join('')+'</tbody></table>';
}
const inputs=['pay','loan','cut','months','cost'].map($);
function family(){
 if(inputs.some(x=>!x.value||!x.validity.valid)){$('budget').textContent='请填写有效的收入、支出、比例和月数。';return}
 const [pay,loan,cut,m,cost]=inputs.map(x=>Number(x.value)),left=pay*(1-cut/100),amt=(left-loan-cost)*m;
 $('budget').textContent='原月供占收入 '+(100*loan/pay).toFixed(1)+'%。待业期间家庭每月收入 '+Math.round(left).toLocaleString()+' 元，'+(left?'月供占比 '+(100*loan/left).toFixed(1)+'%':'没有工资收入，无法用工资覆盖支出')+'。扣除月供及必要开支，'+m+' 个月累计'+(amt<0?'缺口':'结余')+'约 '+Math.round(Math.abs(amt)).toLocaleString()+' 元。';
}
inputs.forEach(x=>x.oninput=family);
Array.from($('cases').children).forEach((el,i)=>el.onclick=()=>{$('g').value=cases[i][1];$('r').value=cases[i][2];paint()});
$('g').oninput=$('r').oninput=$('area').onchange=paint;paint();family()
})();
