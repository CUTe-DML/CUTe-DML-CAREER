const WHO={
student:'<h3>給高三的你</h3><p>先別急著問「這系好不好」，先問「我喜歡做哪一種事？」愛做內容與社群、愛研究消費者，走行銷；愛算數字、愛流程與效率，走電商物流；想去日本或美國看看，系上也有路。往下選一條路線，看看四年後可能在哪裡。</p>',
parent:'<h3>給家長</h3><p>您最在意的多半是：出路明確嗎、孩子有沒有被帶到職場、花費值不值得。系上的答案是「一年企業實習＋證照競賽＋國際交流」。請看「畢業出路」與「家長常問」，細節以系辦與官網公告為準。</p>'};
const TRACKS={
mk:{t:'數位行銷與行銷企劃',d:'適合愛創意、愛社群、對品牌與消費者好奇的人。',r:['社群與內容行銷專員','數位廣告投放與數據分析','品牌與活動企劃','市場研究、公關與業務行銷'],s:['文案與簡報表達','Google／Meta 廣告與數據工具','行銷企劃競賽經驗','AI 輔助內容與分析']},
ec:{t:'電商流通與智慧物流',d:'適合重視效率、邏輯，喜歡把事情「跑順」的人。',r:['電商營運與商品企劃','通路與連鎖門市管理','倉儲、配送與供應鏈管理','採購與物流資訊系統管理'],s:['營運與庫存數據判讀','物流、供應鏈基礎觀念','Excel 與管理工具實作','跨部門溝通']},
gl:{t:'日語與國際市場',d:'適合語言能力強，或想到日本、美國工作與進修的人。',r:['跨境電商與國際行銷','日商與外商業務、客服、採購','國際貿易與物流窗口','赴日、赴美進修後的國際職涯'],s:['日語或英語溝通','交換、學海與雙聯經驗','跨文化理解','國際競賽與實習經驗']}};
const PREP=['瀏覽系官網的「實習專區」與合作企業夥伴，看看自己喜歡哪種公司','挑出兩個感興趣的方向，各看一支系上學長姐或老師的影片','整理高中的社團、競賽、語文成績，思考哪些可用於申請','和家人談好：想就業、升學還是出國，各自的時間與預算','報名入學說明或參訪，把問題列好，直接問系辦'];
const $=s=>document.querySelector(s);
function who(k){$('#whobox').innerHTML=WHO[k];document.querySelectorAll('.who button').forEach(b=>b.classList.toggle('on',b.dataset.who===k))}
function tab(k){const x=TRACKS[k];$('#tabbox').innerHTML=`<h3>${x.t}</h3><p>${x.d}</p><b>可能的職務方向</b><ul>${x.r.map(i=>`<li>${i}</li>`).join('')}</ul><b>在校可先累積</b><ul>${x.s.map(i=>`<li>${i}</li>`).join('')}</ul>`;
document.querySelectorAll('.tabs button').forEach(b=>{const on=b.dataset.t===k;b.classList.toggle('on',on);b.setAttribute('aria-selected',on)})}
document.querySelectorAll('.who button').forEach(b=>b.onclick=()=>who(b.dataset.who));
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>tab(b.dataset.t));
$('#check').innerHTML=PREP.map((p,i)=>`<li><label><input type="checkbox"><span>${p}</span></label></li>`).join('');
who('student');tab('mk');
