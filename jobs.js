(()=>{
const info=[["urban","全国城镇调查失业率","11 月","%",2026,5.1,"国家统计局","https://www.stats.gov.cn/sj/xwfbh/fbhwd/202612/t20261215_1966084.html","环比持平，不能代替深圳失业率。"],["young","全国青年失业率","11 月","%",2026,16.7,"国家统计局数据报道","https://www.thepaper.cn/newsDetail_forward_34723182","16 至 24 岁，剔除在校生。"],["entry","全国 25 至 29 岁失业率","11 月","%",2026,7.4,"国家统计局数据报道","https://www.thepaper.cn/newsDetail_forward_34723182","剔除在校生，观察初入职场后的就业压力。"],["prime","全国 30 至 59 岁失业率","11 月","%",2026,3.9,"国家统计局数据报道","https://www.thepaper.cn/newsDetail_forward_34723182","观察就业压力是否扩大至家庭主要收入群体。"],["open","深圳在招岗位样本","12 月 22 日","个",2026,11214,"求职者营地","https://qzzyd.com/s/%E6%B7%B1%E5%9C%B3","取 06:26 页面标题区。概览区另列 12,182 个，更新不同步。限同平台同位置比较。"],["salary","深圳招聘月薪中位数","12 月 22 日","元",2026,13000,"求职者营地","https://qzzyd.com/s/%E6%B7%B1%E5%9C%B3","约数，取概览中 1,456 个标注税前薪资的岗位。岗位构成会变。"],["weeks","深圳再就业时长中位数","全年","周",null,null,"","","按失业至再就业的时长记录，不能从再就业人数反推。"],["reemployed","深圳失业人员实现再就业","全年","人",2025,129686,"公共就业服务年报","https://hrss.sz.gov.cn/attachment/1/1698/1698635/12706440.pdf#page=3","人数上升可能源于失业基数或再就业服务变化。"],["payroll","深圳职工养老保险实际缴费","12 月","万人",null,null,"","","当月有实际缴费记录的在职人数，按人去重。"],["insured","深圳城镇职工养老保险参保","年末","万人",2025,1541.82,"深圳统计公报","https://www.sz.gov.cn/zfgb/2026/gb1416/content/post_12848555.html","参保口径与当月在职实缴口径不同。"],["prepay","深圳住房按揭提前还款率","全年","%",null,null,"","","年内提前偿还的商业住房按揭本金 ÷ 年初余额。利率变化也会影响此项。"],["sales","深圳住宅法拍成交","1 至 11 月","套",2026,3517,"中指云月报摘要","https://www.cih-index.com/report/detail/132688.html","住宅成交量。来源为平台自动摘要，待核原表，不能视为失业导致的断供数。"],["clearance","深圳住宅法拍清仓率","1 至 11 月","%",2026,79.12,"中指云月报摘要","https://www.cih-index.com/report/detail/132688.html","按平台清仓率口径。自动摘要待核，勿用当月成交除以当月新增。"],["rent","深圳九区租金同比中位数","9 至 11 月","%",2026,-6.33,"租售样本 CSV","district-market.csv","各区 3 个月平均租金同比的中位数，9 区中 8 区下滑。不是全市加权租金。"],["income","深圳人均可支配收入增速","全年","%",2025,4.7,"深圳统计公报","https://www.sz.gov.cn/zfgb/2026/gb1416/content/post_12848555.html","按公报名义增速填报，留意收入分布变化。"]],areas=[["南山","后海",17],["南山","科技园",15],["南山","西丽",17],["南山","前海",15],["南山","华侨城",14],["南山","蛇口",13],["南山","南山中心区",9],["南山","南油",7],["南山","南头",6],["福田","香蜜湖",16],["福田","福田中心区",13],["福田","农科中心",13],["福田","竹子林",10],["福田","车公庙",12],["福田","景田",11],["福田","石厦",9],["福田","莲花",9],["福田","笔架山",11],["福田","梅林",10],["福田","上下沙",10],["福田","八卦岭",6],["福田","华强",6],["福田","新洲",6],["福田","皇岗",7],["福田","上步",5],["福田","保税区",5],["宝安","宝安中心区",14],["宝安","新安",11],["宝安","西乡",9],["宝安","石岩",6],["宝安","福永",3],["宝安","沙井",1],["宝安","松岗",0],["光明","光明",11],["光明","公明",3],["罗湖","银湖",3],["罗湖","笋岗",6],["罗湖","蔡屋围",5],["罗湖","翠竹",2],["罗湖","莲塘",2],["罗湖","洪湖",1],["罗湖","黄贝岭",0],["罗湖","水库",-1],["罗湖","布心",-1],["罗湖","东门",-4],["罗湖","宝安南",-3],["罗湖","人民南",-2],["罗湖","泥岗",0],["龙华","民治",6],["龙华","龙华",1],["龙华","观澜",-2],["龙华","大浪",-3],["龙岗","坂田",8],["龙岗","龙岗中心城",3],["龙岗","布吉",-1],["龙岗","横岗",-2],["龙岗","平湖",-2],["龙岗","坪地",-6],["坪山","坪山",2],["坪山","坑梓",-5],["盐田","沙头角",-3],["盐田","梅沙",-6],["盐田","盐田港",-9],["大鹏新区","葵涌",-2],["大鹏新区","大鹏",-6],["大鹏新区","南澳",-7],["龙岗","大运",8],["龙岗","龙城",3],["龙华","红山",8],["龙华","深圳北站",6],["光明","光明科学城",13],["光明","凤凰城",11],["坪山","坪山中心",4],["坪山","石井",-4],["南山","粤海",15],["南山","深圳湾",16],["南山","桂湾",15],["福田","百花",10],["深汕","鹅埠",1],["深汕","小漠",-5],["龙岗","布吉·大芬",1]];
const by=id=>document.getElementById(id),b=k=>by('jb-'+k),r=k=>by('rk-'+k),format=(x,n=1)=>{const v=Number(x.toFixed(n));return (v>0?'+':'')+v.toFixed(n)};
const cases=[[0,25,0],[3,25,2],[10,25,5],[20,25,10]],controls=[0,1,2].map(i=>b(i));
b('place').innerHTML=areas.map(([d,n],i)=>'<option value="'+i+'">'+d+' · '+n+'</option>').join('');
b('place').value=areas.findIndex(a=>a[1]==='布吉·大芬');
function show(){
 let z=controls.map(x=>+x.value),[hit,back,risk]=z,[d,n,p]=areas[+b('place').value];
 let lost=69005.68/81122.87*(hit/100)*(1-back/100),mult=(1-lost)*(1-risk/100);
 z.forEach((x,i)=>b('v'+i).textContent=x+'%');
 cases.forEach((c,i)=>b('cases').children[i].setAttribute('aria-pressed',String(c.every((v,j)=>v===z[j]))));
 b('read').textContent='到 2030 年，人均可支配收入比原预测低 '+(lost*100).toFixed(2)+'%，对应年化增长 '+format((1.04*(1-lost)**.25-1)*100,2)+'%。房价四年累计变化为深圳 '+format(107.62698752*mult-100)+'%，'+n+' '+format((100+p)*mult-100)+'%。';
}
controls.forEach(x=>x.oninput=show);b('place').onchange=show;
cases.forEach((c,i)=>b('cases').children[i].onclick=()=>{controls.forEach((x,j)=>x.value=c[j]);show()});show();
const key='sz.labor.2026.v1',years=[2026,2027,2028,2029,2030];
let memo={},fail=false;
try{memo=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{fail=true}
const val=(row,year)=>row[4]===year?row[5]:memo[row[0]+'-'+year]??null;
function summary(){
 const y=+r('year').value;let count=0,up=0,down=0;
 for(let row of info){
  let v=val(row,y),prev=val(row,y-1),id=row[0],change=by('rk-change-'+id);
  if(v!=null)count++;
  if(v==null||prev==null){change.textContent='—';continue}
  const diff=v-prev;if(diff>0)up++;if(diff<0)down++;
  change.textContent=format(diff,2)+(row[3]==='%'?' 个百分点':' '+row[3])
 }
 r('status').textContent=y+' 年有 '+count+' / '+info.length+' 项数据，与上年相比 '+up+' 项上升、'+down+' 项下降。'+(fail?'浏览器存储不可用，请及时导出。':'增减仅表示数值变化。')
}
function draw(){
 let y=+r('year').value;
 r('body').innerHTML='<table><thead><tr><th>指标与单位</th><th>基期记录</th><th>'+y+' 年</th><th>比上年</th><th>口径及来源</th></tr></thead><tbody>'+info.map(([id,name,f,u,yr,v,src,url,note])=>{
 const bound=u==='%'?' min="'+(['rent','income'].includes(id)?-100:0)+'" '+(['rent','income'].includes(id)?'':'max="100"'):' min="0"';
 return '<tr><td>'+name+'<small>'+f+' · '+u+'</small></td><td>'+(yr?v.toLocaleString('zh-CN')+'<small>'+yr+' 年</small>':'<span class="empty">待补</span>')+'</td><td>'+(yr===y?'已留档':'<input type="number" step="'+(['个','套','人'].includes(u)?1:'any')+'" id="rk-in-'+id+'" aria-label="'+y+name+u+'" '+bound+'>')+'</td><td id="rk-change-'+id+'"></td><td>'+(url?'<a href="'+url+'" target="_blank" rel="noopener">'+src+'</a>　':'')+note+'</td></tr>'
 }).join('')+'</tbody></table>';
 for(let row of info){
  if(row[4]===y)continue;
  let id=row[0],el=by('rk-in-'+id),k=id+'-'+y;el.value=val(row,y)??'';
  el.oninput=()=>{
   if(!el.validity.valid){r('status').textContent='请校正输入，未保存无效数值。';return}
   if(el.value==='')delete memo[k];else memo[k]=el.valueAsNumber;
   try{localStorage.setItem(key,JSON.stringify(memo))}catch{fail=true}
   summary()
  }
 }
 summary()
}
r('year').onchange=draw;r('year').value='2026';draw();
r('export').onclick=()=>{
 const rows=[['指标','时间范围','单位','基期年','基期值',...years,'基期来源','说明'],...info.map(row=>[...row.slice(1,6),...years.map(y=>val(row,y)),row[7],row[8]])];
 const csv=rows.map(row=>row.map(x=>'"'+String(x??'').replace(/"/g,'""')+'"').join(',')).join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['\uFEFF'+csv],{type:'text/csv;charset=utf-8'}));a.download='深圳就业与住房风险监测.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1200)
};
})();
