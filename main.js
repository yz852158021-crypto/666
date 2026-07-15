const maps=[
{id:'village',name:'牛家村',type:'新手永久场景',img:'WDCS/JPG/qyz.jpg',rule:'温和无争，所有NPC永久常驻，新旧存档皆可交互。',npcs:[
['butcher','肉铺掌柜','新手物资收购','山野猎物皆是人间食材，猎户勤勉，便可换得碎银度日。','全员开放','收购猎物、兽皮、妖兽皮毛；冬季皮毛溢价20%。','sellHide',10,'赠予新手疗伤丹×2'],
['herb','药材小贩','丹药材料补给','山野草药虽凡俗，亦可疗伤固本，助初入仙途者稳扎根基。','全员开放','售卖金创药、疗伤丹、初级草药、清心草与炼丹辅料；福缘≥9额外赠草药。','buyHerb',0,'福缘赠礼'],
['beggar','老乞丐','隐藏奇遇','老朽漂泊半生，饥寒度日，若得施主接济，便赠些许微薄道缘。','全员开放','累计接济3次，解锁基础剑法、剑法熟练度+50、青云剑派隐藏前置线索。','feedBeggar',3,'基础剑法与青云线索'],
['tavern','酒馆掌柜','门派前置好感','江湖过客皆可落座小酌，一杯薄酒，可结江湖善缘。','全员开放','每日最多赠酒3次，小幅提升全门派前置好感；累计10次解锁江湖传闻。','wine',10,'江湖传闻线索'],
['woodcutter','村口樵夫','伐木引导','伐木强身，锤炼筋骨，亦是修仙固本之道。','全员开放','讲解伐木规则，收购木材与木质材料。','wood',0,'力道心得'],
['fisher','河边渔翁','钓鱼引导','垂纶观水，可知福缘深浅，金鳞现世，自有道缘相随。','全员开放','解读钓鱼奇遇机制，钓获千年娃娃鱼后赠福缘丹×1。','fish',1,'福缘丹×1'],
['picker','后山采药人','草药毒材辨识','草木有灵，善辨药毒，方能入山而不迷。','全员开放','区分草药与毒材，提示捕毒虫风险，每日领取初级草药一份。','dailyHerb',0,'初级草药']]
},
{id:'qingyun',name:'青云剑派',type:'正道门派',img:'WDCS/JPG/ymdf.jpg',rule:'禁止恶意PK，低侠义触发宗门警戒，青云弟子解锁高阶交互。',gate:p=>p.sect==='青云剑派',npcs:[
['qy_master','青云道尊','掌门','剑道求真，心正剑明，潜心修行，方得大道。','青云弟子、灵敏≥20、侠义≥0','月度剑道问道：斩3柄剑灵，贡献+200、剑熟练+300、剑伤+2%、寿元+2。','monthlyQY',0,'剑冢秘境每日+1'],
['qinglan','青岚真人','传功长老','剑法千变，唯熟臻境，勤修不辍，方可破局。','青云弟子','每日三次：剑法演练、剑塔清扫、师弟解惑；熟络解幻影神剑，挚友解青云心法。','dailySect',0,'剑法熟练度'],
['lingyun','凌云','执律弟子','身入正道，当除奸邪，守宗门安宁，护江湖太平。','青云弟子、侠义≥30','宗门巡逻、山野除魔；挚友后高阶剑谱残页概率翻倍。','chivalry',0,'侠义与剑谱残页'],
['qinghe','青禾居士','杂货商','宗门诸物，取之有度，用之以勤。','青云弟子','兑换青云矿石、剑法书页、剑修丹药、强化材料、贡献令牌。','shop',0,'门派物资'],
['jianchen','剑尘','任务接引','诸般历练，皆为磨剑。','青云弟子','每日任务枢纽：采集、讨伐、递送、剑冢前置。','task',0,'宗门历练'],
['qy_guard','山门守卫','门禁稽查','山门清肃，非本门弟子止步。','青云弟子','非青云禁止入内，低侠义触发宗门警戒，全属性小降1时辰。','guard',0,'门禁状态']]
},
{id:'fire',name:'玄火道宗',type:'中立火系门派',img:'WDCS/JPG/hyng.png',rule:'常驻高温，火系增伤水系减伤，正邪双向准入。',gate:p=>p.sect==='玄火道宗',npcs:[
['fire_master','赤阳道君','宗主','心火炼道，焚尽虚妄，火道无边，丹武同源。','玄火弟子、慧轮前置、福缘≥15','月度心火炼道：灼烧概率+3%、炼丹成功+2%、寿元+2。','monthlyFire',0,'万火归墟'],
['yanjizi','炎机子','火系传功','火随心动，心定则焰不狂。','玄火弟子','火脉修炼、火妖清缴；解火灵心法，增火伤延灼烧。','fireTrain',0,'火灵材料'],
['toad','火蟾道人','丹堂执事','丹火不息，药性自明。','玄火弟子、基础炼丹','炼指定丹药得炼丹熟练、丹方碎片；尊师解高阶火丹方。','alchemy',0,'丹方碎片'],
['liefeng','烈风','宗门守卫','火屏之外，邪瘴勿近。','玄火弟子','宗门御敌、瘴气屏障加固，奖贡献与毒抗丹。','guard',0,'毒抗丹药']]
},
{id:'wudang',name:'武当山门',type:'正道养生门派',img:'WDCS/JPG/kldz.png',rule:'打坐收益增幅、DEBUFF减免、定力提升加成，高侠义准入。',gate:p=>p.sect==='武当山门',npcs:[
['wd_master','清虚真人','掌门','静心守道，固本培元，攻守相辅，方得长生。','武当弟子、定力≥15、侠义≥50','月度静心悟道：定力+3、DEBUFF回合-1、气血上限增幅、寿元+2。','monthlyWD',0,'太极归一诀'],
['yunchen','云尘子','静心传功师','云水无形，守心有常。','武当弟子','静心打坐、感悟道韵、养护灵草；解流云护体功。','meditate',0,'根骨与定力'],
['qingxuan','清玄','丹药堂执事','草药养生，丹香疗疾。','武当弟子','采养生草药、炼疗伤丹；解根骨增幅丹、静心丹。','alchemy',0,'养生丹药'],
['xuanyue','玄岳','山门守卫','侠心未明者，莫扰清修。','侠义≥50','侠义不足触发警戒，气血防御临降，离场解除。','guard',0,'门禁状态']]
},
{id:'quanzhen',name:'全真教',type:'均衡道门',img:'WDCS/JPG/ysbg.png',rule:'全属性修炼增益、轮回减耗，圆满后解古墓转派。',gate:p=>p.sect==='全真教',npcs:[
['qz_master','纯阳真人','全真掌教','大道均衡，无偏无倚，循序修行，可破轮回桎梏。','全真弟子、悟性≥12','月度全真悟道：全属性效率+1%、轮回经脉损耗-2%；12月圆满触发古墓。','monthlyQZ',12,'古墓转派剧情'],
['mingde','明德真人','传功道长','内外同修，不偏不倚。','全真弟子','道经诵读、武学演练、秘境清扫，提升全武学熟练并小幅增悟。','trainAll',0,'均衡熟练度'],
['suxin','素心道人','丹药执事','清心净念，可避邪扰。','全真弟子','采净化草药、炼清心丹；兑换心魔清除、邪气净化道具。','purify',0,'净化道具']]
},
{id:'tomb',name:'隐藏古墓派',type:'隐藏门派',img:'WDCS/JPG/xfl.jpg',rule:'全真12月圆满、悟性≥15、定力≥20、侠义≥0后开放。',gate:p=>p.flags.tomb,npcs:[
['longmiao','龙渺仙子','古墓传人','汝道心澄澈，修行圆满，可入古墓，修幽影长生之道。','古墓准入者','月度幽影悟道：轻功闪避+3%、DEBUFF回合-1、奇遇概率提升。','monthlyTomb',0,'古墓幽玄诀'],
['moying','墨影','古墓守影','影随身转，步踏无声。','古墓准入者','幽林试炼、闪避修行、秘境清怪，奖身法熟练、闪避、隐身道具。','shadow',0,'隐身道具']]
},
{id:'juxian',name:'聚贤庄',type:'中立公共场景',img:'WDCS/JPG/cz.png',rule:'无阵营限制，江湖任务、招募、传闻核心场景。',npcs:[
['bounty','悬赏接引使','悬赏枢纽','悬赏既出，诸侠量力而行。','全员；高阶需侠义≥30与修为达标','每日3轮普通、1轮高阶：妖兽、邪修、搜集、秘境、BOSS。','bounty',0,'侠义与悬赏奖励'],
['storyteller','江湖说书人','传闻线索','一卷江湖事，半藏有缘人。','全员；福缘≥9得独家支线','每日随机传闻：秘境线索、怪物刷新、隐藏任务入口。','rumor',0,'稀有道具线索'],
['recruit','伙伴招募执事','队友招募','同道相逢，结伴可远行。','全员','消耗银两、侠义解锁不同品质队友，管理后备队友与专属任务。','recruit',0,'伙伴名册']]
},
{id:'wild',name:'野外荒原',type:'打怪采集场景',img:'WDCS/JPG/dgr.png',rule:'全天气生效，高风险随机事件，无固定人工NPC。',npcs:[
['lost','迷途修士','随机临时NPC','道友留步，可否指一条归途？','切换野外、高福缘概率','救助得侠义+1~3，随机修为、丹药奖励。','randomGood',0,'修为丹药'],
['spy','邪修探子','随机敌对NPC','桀桀，此地荒僻，正好下手。','低侠义、夜间、极端天气高概率','击杀得侠义+2~4，掉魔功材料、毒材；败则损银两修为。','fightSpy',0,'魔功材料'],
['hermit','隐世散人','奇遇专属NPC','山中一面，便是道缘。','福缘≥9，终身单次','隐士传功，大幅武学熟练、小幅全属性增幅。','hermit',1,'隐士传功']]
},
{id:'secret',name:'四大秘境',type:'秘境专属NPC',img:'WDCS/JPG/kbyg.png',rule:'各门派秘境独立入口，NPC负责增益、试炼与通关奖励。',npcs:[
['poison','毒渊守使','瘴气毒渊','毒瘴深处，非有火脉护身不可入。','玄火道宗','入口对接、秘境任务、毒抗buff；通关得高阶毒材、灼烧抗性丹。','dungeon',0,'毒抗buff'],
['swordspirit','剑灵接引','剑冢古塔','剑鸣古塔，问心亦问锋。','青云剑派','开启剑塔试炼、触发剑灵战斗、加持剑法感悟。','dungeon',0,'剑法增幅'],
['calm','静心灵修','静心古洞','一念清明，万邪不侵。','武当山门','静心悟道加持、DEBUFF清除、防御buff刷新。','dungeon',0,'防御buff'],
['daoyun','道韵灵体','道门秘境','均衡之道，生生不息。','全真教','均衡道韵加持、修炼效率增幅、轮回损耗减免。','dungeon',0,'修炼增幅']]
}];
const rel=['陌生','初识','熟络','挚友','尊师'];const sects=['散人','青云剑派','玄火道宗','武当山门','全真教'];
let state=load();let current=maps[0].id, selected=null;
function fresh(){return{sect:'散人',silver:120,life:60,chivalry:50,attrs:{灵敏:20,福缘:9,定力:20,悟性:15},bag:{},npc:{},flags:{},log:['你于牛家村醒来，长生路始。']}}
function load(){return JSON.parse(localStorage.getItem('wdcs-save')||'null')||fresh()}function save(){localStorage.setItem('wdcs-save',JSON.stringify(state))}
function npcState(id){return state.npc[id]||(state.npc[id]={aff:0,count:0,done:false,lastDay:0})}function day(){return Math.floor(Date.now()/86400000)}
function can(map,n){if(!map.gate)return true;return map.gate(state)}
function act(n){let s=npcState(n[0]); if(n[6].startsWith('monthly')&&s.lastDay>day()-28)return log('月度机缘尚未轮转。','bad'); if(['dailyHerb','dailySect','bounty','rumor'].includes(n[6])&&s.lastDay===day())return log('今日已结此缘，待明日天光再来。','bad'); s.count++;s.aff=Math.min(4,s.aff+1);s.lastDay=day();state.silver+=8; state.life+= n[6].startsWith('monthly')?2:0; if(n[6]==='chivalry'||n[6]==='randomGood'||n[6]==='fightSpy')state.chivalry+=2; if(n[6]==='feedBeggar'&&s.count>=3&&!state.flags.beggar){state.flags.beggar=true;state.bag['基础剑法']=1;log('老乞丐拈须一笑，传你基础剑法，并留下青云线索。','ok')} if(n[6]==='monthlyQZ'&&s.count>=12){state.flags.tomb=true;log('全真十二月功行圆满，古墓幽径已在心中显现。','ok')} if(n[7]&&s.count>=n[7]&&!s.done){s.done=true;state.bag[n[8]]=(state.bag[n[8]]||0)+1;log(`隐藏触发：${n[8]} 已永久留存。`,'ok')} log(`${n[1]}：${n[3]} 获得${n[8]}，好感至「${rel[s.aff]}」。`);save();render()}
function log(t,c=''){state.log.unshift(c?`<span class="${c}">${t}</span>`:t);state.log=state.log.slice(0,60)}
function reincarnate(){let keep={...state.flags};let bag={...state.bag};state=fresh();state.flags=keep;state.bag=bag;log('轮回已启：NPC好感与任务重置，隐藏权限、专属武学永久留存。','ok');save();render()}
function render(){let map=maps.find(m=>m.id===current), npc=selected&&map.npcs.find(n=>n[0]===selected);document.getElementById('app').innerHTML=`<header><h1>问道长生</h1><div class="subtitle">全地图NPC细节落地版 · 本地存档 · 轮回留存</div></header><main class="layout"><aside class="card"><h3>道身</h3><label>门派 <select onchange="state.sect=this.value;save();render()">${sects.map(x=>`<option ${state.sect===x?'selected':''}>${x}</option>`).join('')}</select></label><div class="stats">${[['银两',state.silver],['寿元',state.life],['侠义',state.chivalry],...Object.entries(state.attrs)].map(x=>`<div class="pill">${x[0]}：${x[1]}</div>`).join('')}</div><button class="action" onclick="reincarnate()">轮回转生</button><h3>地图</h3>${maps.map(m=>`<button class="map-btn ${m.id===current?'active':''} ${m.gate&&!m.gate(state)?'locked':''}" onclick="current='${m.id}';selected=null;render()">${m.name}</button>`).join('')}</aside><section class="scene" style="background-image:url('${map.img}')"><div class="shade"><h2>${map.name}</h2><p>${map.type}｜${map.rule}</p><div>${map.gate&&!map.gate(state)?'<span class="tag bad">高阶交互锁定，仅可基础对话</span>':'<span class="tag ok">准入通过</span>'}<span class="tag">刷新页面不重置</span><span class="tag">古风话术</span></div><h3>NPC</h3><div class="npc-grid">${map.npcs.map(n=>{let s=npcState(n[0]);return`<button class="npc-btn ${selected===n[0]?'active':''}" onclick="selected='${n[0]}';render()"><b>${n[1]}</b><br><span class="small">${n[2]}｜好感：${rel[s.aff]}</span><div class="bar"><i style="width:${(s.aff+1)*20}%"></i></div></button>`}).join('')}</div></div></section><aside class="card"><h3>交互</h3>${npc?detail(map,npc):'<p class="small">请选择一位NPC。</p>'}<h3>江湖记录</h3><div class="log">${state.log.join('<br>')}</div></aside></main>`}
function detail(map,n){let s=npcState(n[0]), locked=!can(map,n);return`<h2>${n[1]}</h2><p class="small">${n[2]}</p><p>“${n[3]}”</p><p><b>准入：</b>${n[4]}</p><p><b>体系：</b>${n[5]}</p><p><b>隐藏/奖励：</b>${n[8]}</p><p><b>好感：</b>${rel[s.aff]}，交互${s.count}次</p><button class="action" onclick="${locked?'log(\'身份不符，高阶入口已锁定。\',\'bad\');render()':'act([\''+n.join("','")+'\'])'}">${locked?'基础对话':'执行交互/任务'}</button>`}
render();
