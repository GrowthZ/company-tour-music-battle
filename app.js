"use strict";
let RAW=[
["Nơi này có anh","Sơn Tùng M-TP","FN7ALfpGxiI","mv"],
["Waiting For You","MONO","CHw1b_1LVBA","audio"],
["See tình","Hoàng Thùy Linh","gJHSDZfJrRY","mv"],
["Bống bống bang bang","YEAH1 MUSIC – bản biểu diễn (thay thế 365)","DXK3f_Imwcw","live"],
["Một nhà","Da LAB","TKlXc3iywoM","lyrics"],
["Thiên Lý Ơi","Jack – J97","PtubtUTZI7A","audio"],
["Bật tình yêu lên","Tăng Duy Tân & Hòa Minzy","VHjMJeLsI0o","lyrics"],
["Có em","Madihu ft. Low G","8BVsIRMG7GI","audio"],
["Hãy trao cho anh","Sơn Tùng M-TP","emMR03tG2CE","audio"],
["Hai phút hơn","Pháo","LWfyUHJcECU","audio"],
["Mất kết nối","Dương Domic","At_RVcArwuM","audio"],
["Ngáo ngơ","Anh Trai Say Hi","WECF30njTEo","audio"],
["Không thể say","HIEUTHUHAI","i0nd3NPJ4MI","mv"],
["Bắc Bling","Hòa Minzy","CL13X-8o4h0","mv"],
["Tái sinh","Tùng Dương","pRs1m5QPxDA","audio"],
["Chăm hoa","MONO","WCm2elbTEZQ","mv"],
["Catch Me If You Can","Anh Trai Say Hi","QYaWsdvULCI","audio"],
["Kim phút kim giờ","ANH TRAI SAY HI (HURRYKNG, HIEUTHUHAI, NEGAV, PHÁP KIỀU, ISAAC)","yoh-oXuR1-g","audio"],
["Từng quen","Wren Evans","zepHPnUDROE","audio"],
["Thích em hơi nhiều","Wren Evans","faSVTByG0LQ","mv"],
["Chạy ngay đi","Sơn Tùng M-TP","32sYGCOYJUM","mv"],
["Lạc trôi","Sơn Tùng M-TP","RKvRLLQtDbg","audio"],
["Em gái mưa","Hương Tràm","_saeBxphal4","audio"],
["Hồng nhan","Jack","ymgdtsTJ3lM","audio"],
["Bạc phận","Jack & K-ICM","WX7dUj14Z00","mv"],
["Sóng gió","Jack & K-ICM","SEsMhb74jTI","audio"],
["Phía sau một cô gái","SOOBIN","vCIc1g_4JWM","mv"],
["Sau tất cả","ERIK","wHF3Jv6Gk2o","mv"],
["Yêu 5","Rhymastic","y576-ONm5II","lyrics"],
["Có chắc yêu là đây","Sơn Tùng M-TP","9jX6cDzLM_k","audio"],
["APT.","ROSÉ & Bruno Mars","DiTd771WumE","audio"],
["Baby Shark","Pinkfong","XqZsoesa55w","mv"],
["Gangnam Style","PSY","9bZkp7q19f0","mv"],
["Despacito","Luis Fonsi ft. Daddy Yankee","t3IyUATcAbE","audio"],
["Baby","Justin Bieber","GqWYJT-iMTw","audio"],
["Đi để trở về","SOOBIN","iy53wPnNCYU","mv"],
["Việt Nam ơi","Minh Beta","oguFVggd8i4","live"],
["Đường đến ngày vinh quang","Bức Tường","IMWGj1wr8_A","audio"],
["Nối vòng tay lớn","Trịnh Công Sơn","D_d55NpYpIs","live"],
["Ngày ấy bạn và tôi","Lynk Lee","O1VMRDx3BCs","mv"],
["Như Một Người Dưng","Nguyễn Thạc Bảo Ngọc","GygAdmSWSwU","mv"],
["Như Một Người Rưng","OSAD × Hà An Huy","hGu7BVQy5G0","mv"],
["Như Một Người Rưng (Orinn Remix)","OSAD × Hà An Huy","YMmsw-Rkhto","remix"],
["LAVIEM (Là Vì Em)","Quang Hùng MasterD, Pháp Kiều, CoolKid, CAPTAIN BOY, DANNY CHUNG","XqLsUne19Gs","live"],
["Lưu Niên","Jack – J97","boKJ5XDs_mY","audio"],
["Lưu Niên (HaiYang Remix)","Jack – J97 × HaiYang","PpLthRkljos","remix"],
["Người Dưng","Jack – J97","vLa5jvCJMGk","audio"],
["Hoa Trong Đá","Jack – J97","FNbT75NoaAI","mv"]
];
const QUESTIONS=[["Bẻ lái","Một con cua đen và một con cua đỏ thi chạy. Đố con nào nhanh hơn?","Cua đen – theo mẹo dân gian, cua đỏ là cua đã luộc chín!","Anh không hỏi môn sinh học nhé. Đố mẹo mà, đừng bắt con cua đỏ chứng minh còn sống!","fun"],["Bẻ lái","Có một đàn vịt đi trước hai con vịt, đi sau hai con vịt và đi giữa hai con vịt. Ít nhất có mấy con vịt?","3 con, xếp thành một hàng.","Hai con trước tính từ con cuối, hai con sau tính từ con đầu.","score"],["Bẻ lái","Một người đi vào rừng được tối đa bao xa?","Nửa khu rừng.","Đi quá nửa là đang đi ra rồi!","score"],["Bẻ lái","Vì sao sư tử lại ăn thịt sống?","Vì sư tử không biết nấu ăn.","Ai biết đầu bếp nào nhận dạy sư tử thì giới thiệu nhé!","fun"],["Bẻ lái","Một con gà trống đẻ trứng trên mái nhà dốc, quả trứng lăn về bên trái hay bên phải?","Không bên nào cả – gà trống không đẻ trứng.","Ai chọn bên trái thì phải xem lại môn sinh học!","score"],["Bẻ lái","Có một xe điện chạy về hướng Bắc, gió thổi về hướng Nam. Khói xe bay hướng nào?","Xe điện không có khói thải.","Câu này dành cho ai nghĩ quá sâu về chiều gió!","score"],["Bẻ lái","Một chiếc máy bay rơi đúng biên giới hai nước. Người ta chôn những người sống sót ở đâu?","Không chôn người sống sót.","May quá, cả xe vẫn còn tỉnh táo.","score"],["Bẻ lái","Con gì sáng đi bốn chân, trưa hai chân, chiều ba chân?","Con người – ẩn dụ các giai đoạn cuộc đời.","Đố cổ điển, nhưng ai nghĩ đến thú cưng là đang đi sai đường.","score"],["Bẻ lái","Cái gì đi lên đi xuống mà vẫn ở nguyên một chỗ?","Cầu thang.","Đi nhiều mà vẫn không được nhận tiền xăng.","score"],["Bẻ lái","Một người lái xe đi ngược chiều trên đường một chiều, qua mặt cảnh sát mà không bị phạt. Vì sao?","Vì người đó đang đi bộ, không lái xe lúc ấy.","Đề không nói người ấy đang ngồi trên xe!","score"],["Bẻ lái","Đố cái gì càng lau càng ướt?","Khăn lau.","Lau xong còn phải phơi nữa.","score"],["Bẻ lái","Cái gì càng nhiều thì càng khó nhìn thấy?","Bóng tối.","Không có đèn là cả xe chuyển sang chế độ bí ẩn.","score"],["Đố chữ","Cái gì có chân mà không biết đi?","Cái bàn hoặc cái ghế.","Chân bàn nghỉ phép vĩnh viễn.","score"],["Đố chữ","Cái gì có răng nhưng không cắn?","Cái lược.","Ai dùng lược chải tóc mạnh quá thì vẫn đau nhé.","score"],["Đố chữ","Cái gì có mắt nhưng không thấy đường?","Cây kim.","Mắt kim nhỏ nên có lý do chính đáng.","score"],["Đố chữ","Cái gì có tai nhưng không nghe?","Cái cốc có tai.","Chuyện bí mật nói với cốc vẫn an toàn – trừ khi có người nghe ké.","score"],["Đố chữ","Cái gì có cổ nhưng không có đầu?","Cái chai hoặc cái áo.","Chiếc áo này không thiếu đầu đâu, thiếu người mặc thôi!","score"],["Đố chữ","Cái gì có nhiều lá mà không phải cây?","Quyển sách.","Lá này không rụng vào mùa thu.","score"],["Đố chữ","Cái gì có miệng mà không ăn?","Miệng giếng.","Miệng giếng cũng không biết hát TikTok.","score"],["Đố chữ","Con gì không có chân mà vẫn đi?","Con sông.","Đội nào bảo con rắn thì cũng hợp lý về nghĩa đen, MC nên chấp nhận!","fun"],["Đố chữ","Cái gì có mặt và kim nhưng không may được quần áo?","Đồng hồ kim.","Cứ đến deadline là kim chạy nhanh hơn chúng ta.","score"],["Đố chữ","Cái gì phải đập vỡ mới có thể sử dụng để nấu ăn?","Quả trứng.","Đập trứng thì thành món ngon, đập điện thoại thì thành hóa đơn sửa chữa.","score"],["Đố chữ","Chữ gì trong bảng chữ cái luôn đứng giữa 'H' và 'K'?","Chữ I và J.","Hai bạn này đang đứng chung hàng.","score"],["Đọc kỹ","Một năm có mấy tháng có ít nhất 28 ngày?","12 tháng.","Bẫy là chữ 'ít nhất'.","score"],["Đọc kỹ","Bạn vượt người đứng thứ hai trong cuộc đua. Bạn đứng thứ mấy?","Thứ hai.","Chưa có quyền nâng cúp!","score"],["Đọc kỹ","Có 3 quả táo trên bàn, bạn lấy 2 quả. Bạn có mấy quả?","2 quả.","Quả không lấy không tự chạy vào túi.","score"],["Đọc kỹ","Có 10 con cá trong bể, 3 con chết nhưng chưa vớt ra. Bể còn mấy con?","10 con.","Mọi người đếm lại, cá chết không tự biến mất.","score"],["Đọc kỹ","Hai người cha và hai người con chia nhau ba quả trứng, mỗi người một quả. Sao đủ?","Chỉ có ba người: ông, bố, con.","Bố vừa là con của ông, vừa là cha của cháu.","score"],["Đọc kỹ","Cái gì càng lấy đi càng lớn?","Cái hố.","Ai đang đào bug xin đừng đào thêm nhé!","score"],["Đọc kỹ","Có 5 cây nến cháy; thổi tắt 2 cây, 3 cây kia cháy hết. Còn mấy cây chưa cháy hết?","2 cây.","Chúc mừng hai cây đã được cứu.","score"],["Đọc kỹ","Nếu hôm kia là thứ Hai thì ngày mai là thứ mấy?","Thứ Năm.","Hôm qua là thứ Ba và hôm nay thứ Tư.","score"],["Đọc kỹ","Trên cây có 5 con chim. Một tiếng động khiến cả đàn bay đi. Còn mấy con?","Không còn con nào.","Đề đã bảo cả đàn bay đi mà!","score"],["Đọc kỹ","Có 6 anh em trai chung một cô em gái. Gia đình có tất cả mấy người con?","7 người con.","Chung một em, chứ không phải mỗi anh một em.","score"],["Đọc kỹ","Bạn đang lái xe buýt, 10 người lên, 3 người xuống. Người lái xe tên gì?","Tên của chính bạn.","MC chỉ vào một bạn: 'Bạn đang lái xe mà!'","score"],["Troll cả xe","Nếu một đội hét đáp án rất to nhưng sai, có nên thưởng điểm vì tự tin không?","Để cả xe biểu quyết, mặc định không cộng điểm thi đấu.","Tự tin phải đi đôi với chính xác!","fun"],["Troll cả xe","Thử tưởng tượng cả xe bỗng mất Wi-Fi đúng lúc nghe nhạc. Ai là người hoảng nhất?","MC hoặc người đang cầm điện thoại phát nhạc!","Đúng kiểu anh đang đứng đây và các bạn đang nhìn anh.","fun"],["Troll cả xe","Bạn có một que diêm, vào phòng tối có nến, đèn dầu và bếp gas. Thứ đầu tiên phải thắp là gì?","Que diêm.","Ai bật bếp trước thì que diêm đang thất nghiệp!","score"],["Troll cả xe","Khi MC nói 'một câu cuối thôi', mọi người nên tin bao nhiêu phần trăm?","Không có đáp án đúng. Cả xe hô số mình chọn!","Lời hứa của MC có thể thay đổi tùy độ vui của cả xe.","fun"],["Troll cả xe","Nếu cả xe được chọn một bài hát để bật ngay bây giờ, đội trái và đội phải chọn bài nào?","Hai đội đề cử, cả xe bỏ phiếu.","Đội thua sẽ được quyền hát theo to nhất!","fun"],["Troll cả xe","Nếu được chọn một câu để hỏi kỹ sư trong chuyến tham quan, bạn muốn hỏi gì?","Câu hỏi ngắn, thực tế, khiến người nghe muốn trả lời.","Bất ngờ là câu này giúp các bạn chuẩn bị cho Company Tour.","fun"],["Troll cả xe","Nếu ai cũng nhìn điện thoại, làm sao MC biết cả xe vẫn đang nghe?","Đề nghị cả xe vỗ tay một nhịp hoặc hô đáp án.","Thử luôn nào! Một, hai, ba!","fun"],["Troll cả xe","Ai trên xe có thể thuộc lời bài hát trong 5 giây mà không nhớ deadline ngày mai?","Bạn nào tự nguyện giơ tay.","Xin mời nhân vật chính lên bảng danh dự Music Battle!","fun"]];
const $=id=>document.getElementById(id);
const storageKey="ictu-music-battle-v2";
let saved={};try{saved=JSON.parse(localStorage.getItem(storageKey)||"{}")||{}}catch{}
const BUILTIN_COUNT=RAW.length;
const savedAdds=Array.isArray(saved.addedSongs)?saved.addedSongs.filter(a=>Array.isArray(a)&&a.length>=3&&/^[A-Za-z0-9_-]{11}$/.test(a[2])):[];
RAW.push(...savedAdds);
const state={
  current:Number.isInteger(saved.current)&&saved.current>=0&&saved.current<RAW.length?saved.current:0,
  score:Array.isArray(saved.score)?saved.score:[0,0],
  used:Array.isArray(saved.used)?saved.used:[],
  removedDefault:Array.isArray(saved.removedDefault)?saved.removedDefault:[],
  addedSongs:savedAdds,
  custom:saved.custom&&typeof saved.custom==="object"?saved.custom:{},
  duration:10,
  part:"intro",answerVisible:true,quiz:0,player:null,ready:false,
  timer:null,session:0,pending:null,playing:false,paused:false,clipEndAt:null
};
function persist(){try{localStorage.setItem(storageKey,JSON.stringify({current:state.current,score:state.score,used:state.used,custom:state.custom,removedDefault:state.removedDefault,addedSongs:state.addedSongs}))}catch{}}
function available(){return RAW.map((_,i)=>i).filter(i=>i>=BUILTIN_COUNT||!state.removedDefault.includes(i))}
function safeCurrent(){let list=available();if(!list.includes(state.current))state.current=list[0]??0}
function song(i){let base=RAW[i],override=state.custom[i]||{};return {title:base[0],artist:base[1],id:override.videoId!==undefined?override.videoId:base[2],type:base[3],intro:Math.max(0,Number(override.intro)||0),chorus:Math.max(0,Number(override.chorus)||0)}}
function message(t){$("message").textContent=t}
function videoId(raw){let x=String(raw||"").trim();if(/^[A-Za-z0-9_-]{11}$/.test(x))return x;try{let u=new URL(x);let host=u.hostname.toLowerCase();if(!(host==="youtu.be"||host==="youtube.com"||host==="www.youtube.com"||host==="m.youtube.com"||host==="music.youtube.com"||host==="youtube-nocookie.com"||host==="www.youtube-nocookie.com"))return "";let id=host==="youtu.be"?u.pathname.split("/")[1]:(u.searchParams.get("v")||u.pathname.split("/").filter(Boolean).pop());return /^[A-Za-z0-9_-]{11}$/.test(id)?id:""}catch{return ""}}
function musicUrl(s){return s.id?"https://music.youtube.com/watch?v="+encodeURIComponent(s.id):"https://music.youtube.com/search?q="+encodeURIComponent(s.title+" "+s.artist)}
function activeTab(name){["music","offline","agenda","quiz","script","setup"].forEach(t=>{$(t+"Panel").classList.toggle("hidden",t!==name)});document.querySelectorAll("[data-tab]").forEach(b=>b.classList.toggle("active",b.dataset.tab===name))}
function drawScores(){[0,1].forEach(i=>{$("score"+i).textContent=state.score[i];$("scoreSummary"+i).textContent=state.score[i]});let a=state.score[0],b=state.score[1];$("leader").textContent=a===b?"Hai đội đang hòa":a>b?"Đội trái hơn "+(a-b)+" điểm":"Đội phải hơn "+(b-a)+" điểm"}
function updateDuration(){let root=$("durationButtons");root.replaceChildren();[3,5,10,15,30,60,0].forEach(n=>{let b=document.createElement("button");b.textContent=n?n+"s":"Full";b.className=n===state.duration?"active":"";b.onclick=()=>{state.duration=n;updateDuration()};root.appendChild(b)})}
function setStatus(s){let el=$("sourceBadge");el.textContent=s.id?(s.type==="audio"?"Đã gắn Audio":s.type==="lyrics"?"Đã gắn Lyrics":s.type==="live"?"Đã gắn Live":s.type==="remix"?"Đã gắn Remix":"Đã gắn MV"):"Chưa gắn nguồn";$("playedBadge").textContent=state.used.includes(state.current)?"✓ Đã chơi":""}
function redrawCurrent(){safeCurrent();if(!available().length){$("trackNo").textContent="DANH SÁCH TRỐNG";$("trackName").textContent="Chưa có bài hát";$("trackSinger").textContent="Dán link YouTube bên dưới để thêm bài";$("sourceBadge").textContent="Không có nguồn";$("playedBadge").textContent="";$("musicLink").href="https://music.youtube.com";redrawList();return}let s=song(state.current);$("trackNo").textContent="BÀI "+String(available().indexOf(state.current)+1).padStart(2,"0")+" / "+available().length;$("trackName").textContent=state.answerVisible?s.title:"ĐOÁN TÊN BÀI HÁT";$("trackSinger").textContent=state.answerVisible?s.artist:"Đáp án đang ẩn";$("hideAnswer").textContent=state.answerVisible?"Ẩn đáp án":"Hiện đáp án";setStatus(s);$("musicLink").href=musicUrl(s);$("videoUrl").value=s.id?"https://www.youtube.com/watch?v="+s.id:"";$("introAt").value=s.intro;$("chorusAt").value=s.chorus;redrawList()}
function redrawList(){let list=$("songList"),term=$("search").value.trim().toLocaleLowerCase("vi"),filter=$("filter").value;list.replaceChildren();RAW.forEach((_,i)=>{if(!available().includes(i))return;let s=song(i),played=state.used.includes(i);if(term&&!(s.title+" "+s.artist).toLocaleLowerCase("vi").includes(term))return;if(filter==="linked"&&!s.id)return;if(filter==="unplayed"&&played)return;let b=document.createElement("button");b.className="songitem"+(i===state.current?" active":"")+(played?" used":"");let n=document.createElement("span");n.className="number";n.textContent=String(i+1).padStart(2,"0");let content=document.createElement("span");content.className="songtext";let title=document.createElement("strong");title.textContent=s.title+(played?" ✓":"");let artist=document.createElement("small");artist.textContent=s.artist;content.append(title,artist);let tag=document.createElement("span");tag.className="tag"+(s.id?"":" unlinked");tag.textContent=s.id?"Nguồn ✓":"Tìm bài";b.append(n,content,tag);b.onclick=()=>selectSong(i);
let del=document.createElement("button");del.className="delete-song";del.type="button";del.title="Xóa khỏi danh sách";del.setAttribute("aria-label","Xóa "+s.title);del.textContent="✕";del.onclick=()=>removeSong(i);
let line=document.createElement("div");line.className="songline";line.append(b,del);list.appendChild(line)});$("countSummary").textContent=available().length+" bài • "+available().filter(i=>song(i).id).length+" đã có nguồn • "+state.used.filter(i=>available().includes(i)).length+" đã chơi"}
function stop(){state.session++;clearTimeout(state.timer);state.timer=null;state.pending=null;state.playing=false;state.paused=false;state.clipEndAt=null;if(state.ready)try{state.player.pauseVideo()}catch{};drawPlaybackButtons()}
function selectSong(i){if(!available().includes(i))return;ambientMode=null;drawAmbient();stop();state.current=i;state.answerVisible=true;persist();redrawCurrent();message("Đã chọn bài "+String(i+1).padStart(2,"0")+". Chọn đoạn phát.");let s=song(i);if(state.ready&&s.id)try{state.player.cueVideoById({videoId:s.id,startSeconds:s.intro})}catch{}}
function markSong(){if(!state.used.includes(state.current))state.used.push(state.current);else state.used=state.used.filter(x=>x!==state.current);persist();redrawCurrent()}
function handlePlay(part){
 if(!ambientMode&&state.pending&&state.part===part&&state.ready){
  if(state.playing){state.player.pauseVideo();return}
  if(state.paused){state.player.playVideo();return}
 }
 stopOffline();ambientMode=null;drawAmbient();if(!available().length){message("Danh sách trống. Hãy thêm bài trước.");return}state.part=part;let s=song(state.current);if(!s.id){message("Bài chưa có nguồn. Bấm Mở YouTube Music hoặc dán link vào phần tùy chỉnh.");return}stop();const start=part==="chorus"?s.chorus:s.intro;let token=state.session;state.pending={token:token,id:s.id,start:start};state.clipEndAt=state.duration?start+state.duration:null;drawPlaybackButtons();if(part==="chorus"&&start===0)message("Mốc điệp khúc chưa thiết lập, đang phát từ 0 giây. Có thể sửa tại Tùy chỉnh.");else message("Đang tải "+(part==="chorus"?"điệp khúc":"nhạc dạo")+" từ giây "+start+"…");if(state.ready)loadPending();else message("Đang tải trình phát YouTube. Chờ xuất hiện video rồi nhấn lại nút phát.")}
function loadPending(){let p=state.pending;if(!p||!state.ready)return;try{state.player.loadVideoById({videoId:p.id,startSeconds:p.start});}catch{message("Không thể tải video. Hãy mở trong YouTube Music.")}}
function playingStarted(){
 const p=state.pending;if(!p||p.token!==state.session)return;
 state.playing=true;state.paused=false;clearTimeout(state.timer);
 drawPlaybackButtons();drawAmbient();
 if(ambientMode){message("Đang phát nhạc "+(ambientMode==="calm"?"dạo":"warm-up")+" (cả bài).");return}
 message("Đang phát "+(state.duration?state.duration+" giây":"toàn bài")+".");
 if(state.clipEndAt!==null){
  const token=state.session;
  const now=Number(state.player.getCurrentTime?.()||p.start);
  state.timer=setTimeout(()=>{
   if(token!==state.session||!state.playing)return;
   state.playing=false;state.paused=false;state.pending=null;state.clipEndAt=null;
   try{state.player.pauseVideo()}catch{}
   drawPlaybackButtons();message("Đã hết đoạn "+state.duration+" giây.");
  },Math.max(0,(state.clipEndAt-now)*1000));
 }
}
function drawPlaybackButtons(){
 const intro=state.playing&&state.pending&&state.part==="intro"&&!ambientMode;
 const chorus=state.playing&&state.pending&&state.part==="chorus"&&!ambientMode;
 $("playIntro").textContent=intro?"❚❚ Tạm dừng":"▶ Nhạc dạo";
 $("playChorus").textContent=chorus?"❚❚ Tạm dừng":"▶ Điệp khúc";
 for(const [id,playing] of [["playIntro",intro],["playChorus",chorus]]){
  $(id).classList.toggle("is-playing",Boolean(playing));
  $(id).setAttribute("aria-pressed",String(Boolean(playing)));
 }
}
function saveEditor(){let id=videoId($("videoUrl").value);let raw=$("videoUrl").value.trim();if(raw&&!id){message("URL YouTube không hợp lệ. Hãy dán URL của một video, không phải URL playlist.");return}state.custom[state.current]={videoId:id,intro:Math.max(0,Math.floor(Number($("introAt").value)||0)),chorus:Math.max(0,Math.floor(Number($("chorusAt").value)||0))};persist();selectSong(state.current);message("Đã lưu nguồn và thời điểm phát trên thiết bị này.")}
function capture(which){if(!state.ready){message("Trình phát chưa sẵn sàng.");return}let at=Math.max(0,Math.floor(state.player.getCurrentTime()||0));$(which==="intro"?"introAt":"chorusAt").value=at;message("Đã lấy mốc "+at+" giây. Nhấn Lưu nguồn để ghi nhớ.")}

function removeSong(i){
 const s=song(i);if(!confirm('Xóa "'+s.title+'" khỏi danh sách trên thiết bị này?'))return;
 stop();
 if(i<BUILTIN_COUNT){if(!state.removedDefault.includes(i))state.removedDefault.push(i)}
 else{
   RAW.splice(i,1);state.addedSongs.splice(i-BUILTIN_COUNT,1);
   let config={};for(const [k,v] of Object.entries(state.custom)){let n=Number(k);if(n<i)config[n]=v;else if(n>i)config[n-1]=v}state.custom=config;
   state.used=state.used.filter(n=>n!==i).map(n=>n>i?n-1:n);
   if(state.current>i)state.current--;else if(state.current===i)state.current=Math.min(i,RAW.length-1);
 }
 safeCurrent();persist();redrawCurrent();message("Đã xóa khỏi danh sách."); 
}
async function addSongByLink(ev){
 ev.preventDefault();let field=$("addSongUrl"),raw=field.value.trim(),id=videoId(raw),feedback=$("addSongFeedback");
 if(!id){feedback.textContent="Link không hợp lệ. Dán link bài trên youtube.com, youtu.be hoặc music.youtube.com.";return}
 const existing=available().find(i=>song(i).id===id);
 if(existing!==undefined){selectSong(existing);feedback.textContent="Bài này đã có trong danh sách, đã chuyển tới bài đó.";return}
 let btn=$("addSongBtn");btn.disabled=true;btn.textContent="Đang thêm…";
 let title="Bài YouTube "+id,artist="Chưa xác định";
 // noembed is an unaffiliated public metadata service; failure must never block add.
 try{
   let ctrl=new AbortController(),timeout=setTimeout(()=>ctrl.abort(),4500);
   try{
     let res=await fetch("https://noembed.com/embed?url="+encodeURIComponent("https://www.youtube.com/watch?v="+id),{signal:ctrl.signal});
     if(res.ok){let meta=await res.json();if(meta.title)title=String(meta.title).slice(0,160);if(meta.author_name)artist=String(meta.author_name).slice(0,120)}
   }finally{clearTimeout(timeout)}
 }catch{}
 state.addedSongs.push([title,artist,id,"audio"]);
 RAW.push([title,artist,id,"audio"]);
 persist();field.value="";selectSong(RAW.length-1);closeAddSongDialog();
 feedback.textContent=title.startsWith("Bài YouTube ")? "Đã thêm bài. Không lấy được tên tự động; có thể đổi tên sau.":"Đã thêm: "+title;
 btn.disabled=false;btn.textContent="+ Thêm bài";
}
function openAddSongDialog(){const d=$("addSongDialog");$("addSongFeedback").textContent="Dán link YouTube hoặc YouTube Music để thêm.";if(typeof d.showModal==="function")d.showModal();else d.setAttribute("open","");setTimeout(()=>$("addSongUrl").focus(),60)}
function closeAddSongDialog(){const d=$("addSongDialog");if(d.open&&typeof d.close==="function")d.close();else d.removeAttribute("open")}
function restoreDefault(){if(!state.removedDefault.length){message("Không có bài mặc định nào bị xóa.");return}state.removedDefault=[];persist();redrawCurrent();message("Đã khôi phục các bài mặc định.")}

function quizPool(){let category=$("quizCategory").value,mode=$("quizMode").value;return QUESTIONS.map((q,i)=>i).filter(i=>(category==="all"||q[0]===category)&&(mode==="all"||q[4]===mode))}
function redrawQuiz(){let pool=quizPool();if(!pool.length){$("quizCount").textContent="Không có câu hỏi phù hợp";$("quizQuestion").textContent="Đổi chủ đề hoặc chế độ để tiếp tục.";$("quizAnswer").classList.add("hidden");$("quizComment").classList.add("hidden");$("showQuiz").disabled=true;$("nextQuiz").disabled=true;$("randomQuiz").disabled=true;$("quizType").textContent="";return}if(!pool.includes(state.quiz))state.quiz=pool[0];let q=QUESTIONS[state.quiz];$("quizCount").textContent="CÂU "+(pool.indexOf(state.quiz)+1)+" / "+pool.length+" · "+q[0];$("quizType").textContent=q[4]==="fun"?"Giao lưu vui · Không chấm điểm":"Thi đấu · Có đáp án";$("quizQuestion").textContent=q[1];$("quizAnswer").textContent=(q[4]==="fun"?"Gợi ý: ":"Đáp án: ")+q[2];$("quizComment").textContent="MC: "+q[3];$("quizAnswer").classList.add("hidden");$("quizComment").classList.add("hidden");$("showQuiz").disabled=false;$("nextQuiz").disabled=false;$("randomQuiz").disabled=false;$("showQuiz").textContent="Hiện đáp án"}
function nextQuiz(random=false){let pool=quizPool();if(!pool.length)return;if(random&&pool.length>1){let choices=pool.filter(i=>i!==state.quiz);state.quiz=choices[Math.floor(Math.random()*choices.length)]}else{state.quiz=pool[(pool.indexOf(state.quiz)+1)%pool.length]}redrawQuiz()}
function exportData(){let json={exportedAt:new Date().toISOString(),config:state.custom,used:state.used,score:state.score,addedSongs:state.addedSongs,removedDefault:state.removedDefault,mcScripts:mcScripts};let blob=new Blob([JSON.stringify(json,null,2)],{type:"application/json"}),a=document.createElement("a"),link=URL.createObjectURL(blob);a.href=link;a.download="music-battle-mc-backup.json";a.click();setTimeout(()=>URL.revokeObjectURL(link),1500)}
window.onYouTubeIframeAPIReady=function(){initYouTube()};
function initYouTube(){if(!window.YT||!YT.Player||state.player)return;state.player=new YT.Player("youtubePlayer",{width:"100%",height:"100%",videoId:song(state.current).id||"M7lc1UVf-VE",playerVars:{playsinline:1,controls:1,fs:0,rel:0,origin:window.location.origin},events:{onReady:function(){state.ready=true;try{let iframe=state.player.getIframe();iframe.setAttribute("playsinline","");iframe.setAttribute("webkit-playsinline","");iframe.setAttribute("allow","autoplay; encrypted-media; picture-in-picture")}catch{}$("playerContainer").classList.add("loaded");message("Trình phát YouTube đã sẵn sàng.");},onStateChange:function(ev){if(ev.data===YT.PlayerState.PLAYING)playingStarted();
 if(ev.data===YT.PlayerState.PAUSED&&state.pending&&state.playing){
  state.playing=false;state.paused=true;clearTimeout(state.timer);
  drawPlaybackButtons();drawAmbient();message("Đã tạm dừng. Bấm Play để tiếp tục.");
 }
 if(ev.data===YT.PlayerState.ENDED){clearTimeout(state.timer);state.playing=false;state.paused=false;state.pending=null;state.clipEndAt=null;drawPlaybackButtons();if(ambientMode)playAmbient(ambientMode,true);else message("Đã phát hết bài.")}},onError:function(ev){clearTimeout(state.timer);state.playing=false;state.paused=false;state.pending=null;state.clipEndAt=null;drawPlaybackButtons();message("Video YouTube không nhúng được (mã "+ev.data+"). Hãy chọn bài khác hoặc bấm Mở YouTube Music.")}}})}
document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>activeTab(b.dataset.tab));
document.querySelectorAll("[data-team]").forEach(b=>b.onclick=()=>{let i=Number(b.dataset.team);state.score[i]=Math.max(0,(Number(state.score[i])||0)+Number(b.dataset.points));drawScores();persist()});
$("resetScore").onclick=()=>{if(confirm("Xóa điểm hai đội?")){state.score=[0,0];drawScores();persist()}};
$("hideAnswer").onclick=()=>{state.answerVisible=!state.answerVisible;redrawCurrent()};
$("playIntro").onclick=()=>handlePlay("intro");
$("playChorus").onclick=()=>handlePlay("chorus");
$("stopBtn").onclick=()=>{stop();ambientMode=null;drawAmbient();message("Đã dừng.")};
$("replayBtn").onclick=()=>ambientMode?playAmbient(ambientMode,false):handlePlay(state.part);
$("nextBtn").onclick=()=>{if(ambientMode)playAmbient(ambientMode,true);else if(available().length)selectSong(available()[(available().indexOf(state.current)+1)%available().length])};
$("markBtn").onclick=markSong;
$("randomBtn").onclick=()=>{let choices=available().filter(i=>!state.used.includes(i)&&song(i).id);if(!choices.length)choices=available().filter(i=>!state.used.includes(i));if(choices.length)selectSong(choices[Math.floor(Math.random()*choices.length)]);else message("Đã chơi hết "+available().length+" bài.")};
$("openAddSong").onclick=openAddSongDialog;
$("closeAddSong").onclick=closeAddSongDialog;
$("cancelAddSong").onclick=closeAddSongDialog;
$("addSongDialog").addEventListener("click",event=>{if(event.target===$("addSongDialog"))closeAddSongDialog()});
$("addSongForm").addEventListener("submit",addSongByLink);$("restoreSongs").onclick=restoreDefault;
$("search").oninput=redrawList;$("filter").onchange=redrawList;
$("saveSong").onclick=saveEditor;
$("captureIntro").onclick=()=>capture("intro");$("captureChorus").onclick=()=>capture("chorus");
$("searchSource").onclick=()=>{let s=song(state.current);window.open("https://music.youtube.com/search?q="+encodeURIComponent(s.title+" "+s.artist+" official audio"),"_blank","noopener")};
$("showQuiz").onclick=()=>{let el=$("quizAnswer");el.classList.toggle("hidden");$("quizComment").classList.toggle("hidden",el.classList.contains("hidden"));$("showQuiz").textContent=el.classList.contains("hidden")?"Hiện đáp án":"Ẩn đáp án"};
$("nextQuiz").onclick=()=>{nextQuiz()};$("randomQuiz").onclick=()=>nextQuiz(true);$("quizCategory").onchange=redrawQuiz;$("quizMode").onchange=redrawQuiz;
$("exportBtn").onclick=exportData;
$("resetPlayed").onclick=()=>{if(confirm("Xóa toàn bộ dấu đã chơi?")){state.used=[];persist();redrawCurrent()}};
updateDuration();drawScores();redrawCurrent();redrawQuiz();
if(window.YT&&YT.Player)initYouTube();

// Progressive Web App install support. Keeps input zoom accessible without viewport lock.
let installPromptEvent=null;
function setupPwaInstall(){
 if("serviceWorker" in navigator){
  window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(e=>console.warn("PWA service worker registration failed",e)));
 }
 const button=document.getElementById("installPwa");
 const help=document.getElementById("pwaInstallHelp");
 const area=document.getElementById("pwaInstallArea");
 if(!button||!help||!area)return;
 if(window.matchMedia&&window.matchMedia("(display-mode: standalone)").matches){area.hidden=true;return}
 const ios=/iPad|iPhone|iPod/i.test(navigator.userAgent);
 if(ios){
  button.textContent="Cách cài";
  help.textContent="Safari: Chia sẻ → Thêm vào Màn hình chính.";
  button.addEventListener("click",()=>alert("Trên Safari: bấm nút Chia sẻ (ô vuông có mũi tên lên) → Thêm vào Màn hình chính → Thêm."));
 }else{
  button.textContent="Cách cài";
  button.addEventListener("click",async()=>{
   if(installPromptEvent){
    const event=installPromptEvent;installPromptEvent=null;
    event.prompt();await event.userChoice;return;
   }
   alert("Trên Chrome: mở menu ⋮ → Thêm vào màn hình chính hoặc Cài đặt ứng dụng.");
  });
  window.addEventListener("beforeinstallprompt",event=>{event.preventDefault();installPromptEvent=event;button.textContent="Cài ứng dụng";help.textContent="Đã sẵn sàng cài đặt trên thiết bị.";});
 }
 window.addEventListener("appinstalled",()=>{area.hidden=true;installPromptEvent=null});
}
setupPwaInstall();


const DEFAULT_MC_SCRIPT=[["Chào đoàn và giới thiệu chương trình","5 phút","Em xin gửi lời chào tới các thầy cô, các anh chị trong Ban Tổ chức và toàn thể các bạn sinh viên đang có mặt trên chuyến xe Company Tour hôm nay.\n\nAnh là Hoàng, Mentor bên CodeGym. Hôm nay anh sẽ đồng hành và phụ trách một số hoạt động giao lưu cùng các em trên xe.\n\nChuyến tham quan là dịp để chúng ta tìm hiểu môi trường làm việc thực tế tại doanh nghiệp, lắng nghe các anh chị trong ngành chia sẻ và có thêm góc nhìn về công việc sau khi ra trường.\n\nAnh hy vọng các em sẽ tận dụng cơ hội này để quan sát, đặt câu hỏi và kết nối những điều đang học với thực tế.\n\nTrước khi bắt đầu, anh hỏi nhanh một chút: các bạn ở cuối xe nghe rõ anh nói không? [Chờ phản hồi.]\n\nRồi, cảm ơn các em. Chúc cả đoàn một chuyến đi an toàn, vui vẻ và có nhiều trải nghiệm đáng nhớ!"],["Làm quen và khởi động","10–15 phút","Trước khi đến doanh nghiệp, chúng ta dành ít phút để làm quen và khởi động không khí trên xe nhé.\n\nAnh muốn hỏi: hôm nay có bạn nào lần đầu tham gia Company Tour không? Các em giơ tay để anh xem nào. [Đợi phản hồi.]\n\nAnh mời một vài bạn giới thiệu ngắn gọn tên, lớp hoặc ngành học và một điều mà mình đang mong chờ nhất trong chuyến đi hôm nay.\n\n[Để các bạn trả lời tự nhiên, hỏi tiếp một câu nếu có chi tiết thú vị. Không ép những bạn chưa sẵn sàng.]\n\nCảm ơn các em. Có vẻ mỗi bạn đến với chuyến đi bằng một sự tò mò khác nhau. Lát nữa mình thử xem những câu hỏi nào sẽ được giải đáp tại doanh nghiệp nhé.\n\nNếu chưa có bạn nào xung phong văn nghệ, anh sẽ mở một vài bài warm-up để cả xe thư giãn. Bạn nào thích hát hoặc muốn đề xuất bài thì cứ chủ động giơ tay, không bắt buộc đâu nhé."],["Giới thiệu lịch trình và lưu ý","5 phút","Trước khi tiếp tục, anh xin nhắc một vài lưu ý để các hoạt động của đoàn diễn ra thuận lợi.\n\nCác em theo dõi thông báo của Ban Tổ chức về thời gian, địa điểm tập trung và di chuyển cùng nhóm của mình. Khi đến doanh nghiệp, chúng ta giữ trật tự tại khu vực làm việc, tuân thủ hướng dẫn của đơn vị đón tiếp và chỉ chụp ảnh, quay phim ở những nơi được cho phép.\n\nAnh khuyến khích mỗi bạn chuẩn bị ít nhất một câu hỏi dành cho các anh chị đang làm việc thực tế. Đó có thể là câu hỏi về công nghệ, quy trình làm dự án, môi trường làm việc hoặc cơ hội thực tập.\n\nTrong thời gian di chuyển, chúng ta sẽ có thêm một số hoạt động giao lưu nhẹ nhàng. Mọi người tham gia thoải mái, ưu tiên an toàn và không làm ảnh hưởng tới bác tài.\n\nCảm ơn các em. Bây giờ mình chuyển sang phần đố vui để khuấy động không khí nhé!"],["Mở màn Quiz đố vui","2 phút","Các em đã sẵn sàng cho phần giao lưu đầu tiên chưa?\n\nChúng ta sẽ bắt đầu với một số câu đố mẹo và đố chữ. Những câu hỏi này không cần kiến thức chuyên môn, nhưng các em nhớ nghe kỹ trước khi đưa ra đáp án nhé.\n\nAnh chia xe thành hai đội: bên trái và bên phải. Với câu thi đấu, đội được mời trả lời đúng sẽ nhận 10 điểm; nếu sai, quyền trả lời chuyển sang đội còn lại. Những câu giao lưu thì mình cùng trao đổi, không tính điểm.\n\nĐể bắt đầu, anh có một câu khá đơn giản: cua đen và cua đỏ, cua nào chạy nhanh hơn?\n\n[Đợi hai đội phản hồi, mời một bạn giải thích. Sau đó mới hiện đáp án.]\n\nRồi, các em bắt đầu thấy cách chơi rồi đấy. Chúng ta đến câu tiếp theo nhé!"],["Chuyển sang Đấu trường âm nhạc","2 phút","Cảm ơn hai đội đã tham gia phần đố vui rất nhiệt tình.\n\nTiếp theo, chúng ta cùng chuyển sang Đấu trường âm nhạc — một thử thách dành cho những bạn thường xuyên nghe nhạc và có khả năng nhận ra bài hát chỉ qua một đoạn rất ngắn.\n\nLuật chơi vẫn theo hai đội bên trái và bên phải. Anh phát một đoạn nhạc; đội nào nhận ra bài thì giơ tay để giành quyền trả lời. Anh sẽ mời lần lượt để việc ghi điểm được rõ ràng.\n\nĐội bên trái đã sẵn sàng chưa? Còn đội bên phải thì sao? [Chờ phản hồi.]\n\nĐược rồi, chúng ta bắt đầu với bài hát đầu tiên!"],["Nghe nhạc đoán bài","10 phút","Ở vòng này, mỗi bài sẽ được phát trong 10 giây. Đội nào đoán đúng tên bài hát được cộng 10 điểm. Nếu bổ sung luật thưởng điểm cho ca sĩ, anh sẽ thông báo trước khi bắt đầu.\n\n[Trước mỗi bài:] Hai đội chú ý lắng nghe nhé. Mời bài tiếp theo!\n\n[Khi trả lời đúng:] Chính xác! Đội mình nhận thêm 10 điểm. Em nhận ra bài hát ở đoạn nào thế? [Mời trả lời ngắn nếu phù hợp.]\n\n[Khi trả lời sai:] Cảm ơn câu trả lời của đội mình. Chưa chính xác, anh mời đội còn lại thử nhé.\n\n[Khi cả hai đội chưa đoán được:] Anh cho cả xe nghe thêm một đoạn. Mọi người cứ bình tĩnh, mình còn cơ hội.\n\n[Khi hai đội cùng trả lời:] Anh thấy cả hai đội đều rất nhanh. Lượt này mình giơ tay để anh xác định đội trả lời trước nhé.\n\n[Nếu phát nhạc gặp trục trặc:] Chúng ta tạm chuyển sang bài khác, anh sẽ quay lại bài này sau.\n\n[Cuối vòng:] Anh xin cập nhật điểm số của hai đội. Chúng ta còn những lượt tiếp theo, nên cơ hội vẫn đang chia đều cho cả xe."],["Hát nối và giao lưu văn nghệ","10 phút","Chúng ta vừa hoàn thành vòng nghe nhạc đoán bài. Bây giờ anh muốn mời các em tham gia một hoạt động nhẹ nhàng hơn: hát nối theo từ khóa.\n\nAnh sẽ đưa ra một từ khóa như “yêu”, “mưa”, “nhớ” hoặc “em”. Mỗi đội có 5 giây suy nghĩ và hát một đoạn ngắn có từ khóa đó. Các bài hát đã sử dụng sẽ không được lặp lại.\n\nBạn nào tự tin có thể hát trước; nếu ngại, cả đội có thể hát cùng nhau. Mình tham gia trên tinh thần giao lưu, không đặt nặng chuyện hát hay hay dở.\n\n[Nếu chưa có ai xung phong:] Không sao, anh sẽ mở một bài warm-up quen thuộc. Ai biết lời thì hát theo tại chỗ; bạn nào muốn đề xuất bài tiếp theo thì giơ tay nhé.\n\nLưu ý cả xe vẫn ngồi đúng vị trí, không di chuyển khi xe đang chạy và giữ âm lượng phù hợp để bác tài tập trung."],["Tổng kết và chuẩn bị xuống xe","5 phút","Như vậy, chúng ta đã hoàn thành các hoạt động giao lưu trên xe.\n\nAnh xin công bố kết quả: đội bên trái đạt ... điểm và đội bên phải đạt ... điểm. [Đọc kết quả thực tế trên bảng điểm nếu có sử dụng.]\n\nXin chúc mừng đội có số điểm cao hơn. Cảm ơn cả hai đội đã tham gia hết mình và tạo nên một không khí rất vui trong suốt hành trình. Mời cả xe dành một tràng pháo tay cho nhau nào!\n\nChúng ta cũng đang chuẩn bị đến địa điểm tham quan. Các em kiểm tra lại điện thoại, ví, balo và đồ dùng cá nhân; đồng thời chú ý hướng dẫn của thầy cô và Ban Tổ chức về việc tập trung, xuống xe.\n\nAnh mong rằng khi bước vào doanh nghiệp, các em sẽ chủ động quan sát, lắng nghe và đặt thật nhiều câu hỏi có ý nghĩa.\n\nCảm ơn các em. Chúng ta chuẩn bị xuống xe nhé!"],["Chặng về: chia sẻ và cảm ơn","10–15 phút","Sau một ngày tham quan và trải nghiệm, chúng ta đang trên hành trình trở về.\n\nTrước tiên, anh muốn cảm ơn các thầy cô, các anh chị trong Ban Tổ chức và toàn thể các bạn sinh viên đã đồng hành cùng chương trình hôm nay.\n\nAnh muốn dành ít phút để nghe cảm nhận của chính các em. Điều gì tại doanh nghiệp khiến em ấn tượng nhất? Có điều gì khác với những gì em từng hình dung về công việc trong ngành IT không?\n\n[Chọn khoảng 2–3 bạn tự nguyện chia sẻ, mỗi bạn khoảng 30 giây. Lắng nghe và hỏi thêm ngắn gọn theo nội dung thực tế.]\n\nCảm ơn những chia sẻ rất chân thành của các em. Anh hy vọng mỗi bạn sẽ mang về ít nhất một điều muốn tiếp tục học hỏi hoặc tìm hiểu thêm sau chuyến đi này.\n\nPhần thời gian còn lại, mọi người nghỉ ngơi thoải mái nhé. Khi gần về đến nơi, các em nhớ kiểm tra tư trang trước khi xuống xe.\n\nChúc cả đoàn trở về an toàn. Cảm ơn các em!"]];
const SCRIPT_KEY="ictu-music-battle-mc-script-v1";
let mcScripts;
try{const v=JSON.parse(localStorage.getItem(SCRIPT_KEY)||"null");mcScripts=Array.isArray(v)&&v.length===DEFAULT_MC_SCRIPT.length&&v.every(s=>Array.isArray(s)&&s.length===3&&s.every(x=>typeof x==="string"))?v:DEFAULT_MC_SCRIPT.map(s=>[...s])}
catch{mcScripts=DEFAULT_MC_SCRIPT.map(s=>[...s])}
let scriptIndex=0,scriptEditing=false;
function scriptSaveStorage(){try{localStorage.setItem(SCRIPT_KEY,JSON.stringify(mcScripts));return true}catch{return false}}
function initScript(){
 const sel=$("scriptSection");sel.replaceChildren();
 mcScripts.forEach((s,i)=>{let option=document.createElement("option");option.value=String(i);option.textContent=(i+1)+". "+s[0];sel.append(option)});
 scriptIndex=Math.min(Math.max(scriptIndex,0),mcScripts.length-1);
 sel.value=String(scriptIndex);
 $("scriptTitle").textContent=mcScripts[scriptIndex][0];
 $("scriptDuration").textContent=mcScripts[scriptIndex][1];
 $("scriptProgress").textContent=(scriptIndex+1)+" / "+mcScripts.length;
 $("scriptText").textContent=mcScripts[scriptIndex][2];
 $("scriptEditor").value=mcScripts[scriptIndex][2];
 $("scriptText").classList.toggle("hidden",scriptEditing);
 $("scriptEditor").classList.toggle("hidden",!scriptEditing);
 $("scriptEditActions").hidden=!scriptEditing;
 $("editScript").textContent=scriptEditing?"Đang chỉnh sửa":"✎ Chỉnh sửa";
 $("scriptSection").disabled=scriptEditing;
 $("prevScript").disabled=scriptEditing||scriptIndex===0;
 $("nextScript").disabled=scriptEditing||scriptIndex===mcScripts.length-1;
}
function editMcScript(){scriptEditing=true;$("scriptStatus").textContent="Nhấn Lưu sau khi sửa. Kịch bản lưu trên thiết bị này.";initScript();$("scriptEditor").focus()}
function saveMcScript(){mcScripts[scriptIndex][2]=$("scriptEditor").value.trim();let ok=scriptSaveStorage();scriptEditing=false;initScript();$("scriptStatus").textContent=ok?"Đã lưu kịch bản trên thiết bị.":"Không thể lưu trên trình duyệt; hãy xuất kịch bản để giữ bản sao."}
function cancelMcScript(){scriptEditing=false;initScript();$("scriptStatus").textContent="Đã hủy chỉnh sửa."}
function downloadScript(){const payload={version:1,exportedAt:new Date().toISOString(),sections:mcScripts};const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});const href=URL.createObjectURL(blob),a=document.createElement("a");a.href=href;a.download="company-tour-mc-script.json";a.click();setTimeout(()=>URL.revokeObjectURL(href),1000)}
$("scriptSection").onchange=e=>{scriptIndex=Number(e.target.value);initScript()};
$("editScript").onclick=()=>{if(!scriptEditing)editMcScript()};
$("saveScript").onclick=saveMcScript;
$("cancelScript").onclick=cancelMcScript;
$("prevScript").onclick=()=>{if(scriptIndex>0){scriptIndex--;initScript()}};
$("nextScript").onclick=()=>{if(scriptIndex<mcScripts.length-1){scriptIndex++;initScript()}};
$("exportScript").onclick=downloadScript;
$("restoreScript").onclick=()=>{if(confirm("Khôi phục toàn bộ kịch bản mẫu? Nội dung đã sửa trên điện thoại sẽ bị thay thế.")){mcScripts=DEFAULT_MC_SCRIPT.map(s=>[...s]);scriptEditing=false;scriptSaveStorage();initScript();$("scriptStatus").textContent="Đã khôi phục kịch bản mẫu."}};
$("applyScriptTone").onclick=()=>{
 if(!confirm("Áp dụng kịch bản MC cân bằng, chỉn chu hơn cho toàn bộ 9 phần? Ứng dụng sẽ lưu bản hiện tại vào bộ nhớ sao lưu trước khi thay thế."))return;
 try{localStorage.setItem("ictu-mc-script-backup-before-tone-update",JSON.stringify(mcScripts))}catch{}
 mcScripts=DEFAULT_MC_SCRIPT.map(s=>[...s]);scriptEditing=false;scriptSaveStorage();initScript();
 $("scriptStatus").textContent="Đã áp dụng văn phong mới. Bản trước được sao lưu trên thiết bị (nếu trình duyệt cho phép).";
};
$("undoScriptTone").onclick=()=>{
 let prev;try{prev=JSON.parse(localStorage.getItem("ictu-mc-script-backup-before-tone-update")||"null")}catch{}
 if(!Array.isArray(prev)||prev.length!==DEFAULT_MC_SCRIPT.length){$("scriptStatus").textContent="Không tìm thấy bản sao lưu trước khi đổi văn phong.";return}
 if(!confirm("Khôi phục kịch bản đã sao lưu trước khi thay văn phong?"))return;
 mcScripts=prev;scriptEditing=false;scriptSaveStorage();initScript();$("scriptStatus").textContent="Đã khôi phục bản cũ.";
};

initScript();



// Agenda times are relative to the start of each journey, not fixed clock times.
const AGENDA_KEY="ictu-company-tour-agenda-v1";
const AGENDA_DEFAULT={
 out:[
  {name:"Chào đoàn & mục tiêu chuyến đi",minutes:10,note:"Giới thiệu thầy cô, BTC, hai doanh nghiệp.",tab:"script",script:0},
  {name:"Làm quen & khởi động",minutes:20,note:"Giới thiệu ngắn gọn, hỏi nhanh, giao lưu vui.",tab:"script",script:1},
  {name:"Lịch trình & lưu ý",minutes:10,note:"Điểm tập trung, Team Lead, tác phong và chụp ảnh.",tab:"script",script:2},
  {name:"Nghỉ ngơi tự do",minutes:30,note:"Hạn chế dùng micro; mở nhạc nền nhẹ.",tab:"music"},
  {name:"Văn nghệ giao lưu",minutes:10,note:"Mời bạn tự nguyện. Nếu chưa ai xung phong, mở Âm nhạc → Warm-up; không ép hát.",tab:"music"},
  {name:"Quiz Gen Z",minutes:15,note:"10–12 câu dễ, vui, có lời bình của MC.",tab:"quiz"},
  {name:"Đấu trường âm nhạc",minutes:20,note:"Đoán nhạc 5 giây, hát nối và hát điệp khúc.",tab:"music"},
  {name:"Chuẩn bị xuống xe",minutes:5,note:"Kiểm tra tư trang, tập hợp theo Team Lead.",tab:"script",script:7}
 ],
 back:[
  {name:"Ổn định chỗ ngồi & điểm danh",minutes:15,note:"Team Lead kiểm tra thành viên, nghỉ ngơi.",tab:"script",script:8},
  {name:"Nghỉ ngơi trên xe",minutes:135,note:"Giảm âm lượng. Có thể điều chỉnh theo thời gian di chuyển.",tab:"music"},
  {name:"Cảm nhận sau Company Tour",minutes:15,note:"Mời 3–5 sinh viên chia sẻ, ai muốn thì phát biểu.",tab:"script",script:8},
  {name:"Tổng kết, cảm ơn đoàn",minutes:5,note:"Cảm ơn nhà trường, doanh nghiệp và BTC.",tab:"script",script:8},
  {name:"Kiểm tra tư trang & xuống xe",minutes:10,note:"Nhắc đồ cá nhân và chuẩn bị xuống xe.",tab:"script",script:8}
 ]
};
let agendaState;
try{
 const raw=JSON.parse(localStorage.getItem(AGENDA_KEY)||"null");
 const valid=g=>Array.isArray(g)&&g.every(e=>e&&typeof e.name==="string"&&Number.isInteger(e.minutes)&&e.minutes>0&&e.minutes<=240&&typeof e.note==="string");
 agendaState=raw&&valid(raw.out)&&valid(raw.back)?raw:JSON.parse(JSON.stringify(AGENDA_DEFAULT));
}catch{agendaState=JSON.parse(JSON.stringify(AGENDA_DEFAULT))}
for(const key of ["out","back"])for(const entry of agendaState[key]){entry.done=Boolean(entry.done);entry.current=Boolean(entry.current)}
let agendaLeg="out",agendaEditing=-1;
function agendaSave(){try{localStorage.setItem(AGENDA_KEY,JSON.stringify(agendaState));return true}catch{return false}}
function agendaTime(mins){return String(Math.floor(mins/60)).padStart(2,"0")+":"+String(mins%60).padStart(2,"0")}
function agendaRender(){
 const list=$("agendaList"),items=agendaState[agendaLeg];list.replaceChildren();
 const total=items.reduce((sum,e)=>sum+e.minutes,0),completed=items.filter(e=>e.done).length;
 $("agendaSummary").textContent=(agendaLeg==="out"?"Chặng đi":"Chặng về")+" · Tổng "+agendaTime(total)+" (dự kiến)";
 $("agendaProgress").textContent=completed+"/"+items.length+" hoàn thành";
 $("agendaOutbound").classList.toggle("active",agendaLeg==="out");
 $("agendaReturn").classList.toggle("active",agendaLeg==="back");
 let offset=0;
 items.forEach((entry,i)=>{
  const line=document.createElement("div");line.className="agenda-item"+(entry.done?" done":"")+(entry.current?" current":"");
  const time=document.createElement("div");time.className="agenda-time";time.textContent=agendaTime(offset)+"–"+agendaTime(offset+entry.minutes);offset+=entry.minutes;
  const body=document.createElement("div");body.className="agenda-item-body";
  const title=document.createElement("div");title.className="agenda-title";title.textContent=entry.name;
  const note=document.createElement("div");note.className="agenda-note";note.textContent=entry.minutes+" phút · "+entry.note;
  const buttons=document.createElement("div");buttons.className="agenda-controls";
  function action(label,click,cls){let b=document.createElement("button");b.type="button";b.textContent=label;b.className=cls||"";b.onclick=click;buttons.append(b)}
  action(entry.done?"↶ Chưa xong":"✓ Hoàn thành",()=>{entry.done=!entry.done;if(entry.done)entry.current=false;agendaSave();agendaRender()},entry.done?"agenda-done":"");
  action(entry.current?"Đang thực hiện":"Bắt đầu",()=>{items.forEach(x=>x.current=false);entry.current=true;entry.done=false;agendaSave();agendaRender()},"agenda-primary");
  action("Mở nội dung",()=>agendaOpenItem(entry));
  action("Sửa",()=>agendaOpenEditor(i));
  action("✕",()=>{if(!confirm('Xóa "'+entry.name+'" khỏi agenda?'))return;items.splice(i,1);agendaSave();agendaRender()});
  body.append(title,note,buttons);line.append(time,body);list.append(line)
 });
 $("agendaNext").disabled=!items.length;
}
function agendaOpenItem(e){
 if(e.tab==="script"&&typeof e.script==="number"){scriptEditing=false;scriptIndex=Math.min(e.script,mcScripts.length-1);initScript();activeTab("script")}
 else activeTab(e.tab==="quiz"?"quiz":"music");
}
function agendaOpenEditor(i){
 agendaEditing=i;const row=i>=0?agendaState[agendaLeg][i]:{name:"",minutes:10,note:""};
 $("agendaDialogHeading").textContent=i>=0?"Sửa hoạt động":"Thêm hoạt động";
 $("agendaName").value=row.name;$("agendaMinutes").value=row.minutes;$("agendaNote").value=row.note;
 $("agendaDialog").showModal();
}
function agendaCloseEditor(){if($("agendaDialog").open)$("agendaDialog").close()}
$("agendaOutbound").onclick=()=>{agendaLeg="out";agendaRender()};
$("agendaReturn").onclick=()=>{agendaLeg="back";agendaRender()};
$("agendaAdd").onclick=()=>agendaOpenEditor(-1);
$("agendaClose").onclick=agendaCloseEditor;$("agendaCancel").onclick=agendaCloseEditor;
$("agendaDialog").addEventListener("click",event=>{if(event.target===$("agendaDialog"))agendaCloseEditor()});
$("agendaForm").onsubmit=event=>{
 event.preventDefault();let name=$("agendaName").value.trim(),minutes=Number($("agendaMinutes").value),note=$("agendaNote").value.trim();
 if(!name||!Number.isInteger(minutes)||minutes<1||minutes>240)return;
 const arr=agendaState[agendaLeg];if(agendaEditing<0)arr.push({name,minutes,note,tab:"script",script:0,done:false,current:false});
 else Object.assign(arr[agendaEditing],{name,minutes,note});
 agendaSave();agendaCloseEditor();agendaRender()
};
$("agendaNext").onclick=()=>{const arr=agendaState[agendaLeg];if(!arr.length)return;const idx=arr.findIndex(e=>e.current);let next=idx<0?arr.findIndex(e=>!e.done):idx+1;if(next<0||next>=arr.length)next=0;arr.forEach(e=>e.current=false);arr[next].current=true;arr[next].done=false;agendaSave();agendaRender();};
$("resetAgenda").onclick=()=>{if(!confirm("Khôi phục agenda gợi ý cho cả chặng đi và chặng về? Các chỉnh sửa sẽ mất."))return;agendaState=JSON.parse(JSON.stringify(AGENDA_DEFAULT));agendaSave();agendaRender()};
agendaRender();


const AMBIENT_PRESETS={
 calm:["Đi để trở về","Một nhà","Ngày ấy bạn và tôi","Nơi này có anh","Việt Nam ơi","Sau tất cả"],
 hype:["APT.","Bắc Bling","See tình","Bật tình yêu lên","Hai phút hơn","Gangnam Style","Catch Me If You Can"]
};
let ambientMode=null,ambientIndex=-1;
function ambientIndexes(mode){
 return (AMBIENT_PRESETS[mode]||[]).map(t=>RAW.findIndex(row=>row[0]===t)).filter(i=>i>=0&&available().includes(i)&&Boolean(song(i).id));
}
function drawAmbient(){
 const calm=ambientMode==="calm",hype=ambientMode==="hype";
 $("ambientCalm").querySelector("strong").textContent=calm?(state.playing?"❚❚ Tạm dừng":"▶ Tiếp tục"):"Nhạc dạo";
 $("ambientHype").querySelector("strong").textContent=hype?(state.playing?"❚❚ Tạm dừng":"▶ Tiếp tục"):"Warm-up";
 $("ambientCalm").classList.toggle("active",calm);
 $("ambientHype").classList.toggle("active",hype);
 $("ambientNext").disabled=!ambientMode;
 $("ambientStop").disabled=!ambientMode;
 const now=$("ambientNow");
 if(ambientMode&&available().includes(state.current)){
  const s=song(state.current);
  now.textContent=(calm?"Nhạc dạo":"Warm-up")+" · "+s.title+" – "+s.artist+". Phát toàn bài; có thể bấm Bài kế tiếp.";
 }else now.textContent="Chọn Nhạc dạo hoặc Warm-up. Khi bắt đầu, video YouTube sẽ được phát trong khung bên dưới.";
 const root=$("ambientTrackList");root.replaceChildren();
 for(const mode of ["calm","hype"]){
  const title=document.createElement("div");title.className="minilabel";title.textContent=mode==="calm"?"NHẠC DẠO":"WARM-UP";root.append(title);
  const list=document.createElement("div");list.className="ambient-track-list";
  AMBIENT_PRESETS[mode].forEach(track=>{
   const i=RAW.findIndex(s=>s[0]===track);
   const b=document.createElement("button");b.type="button";b.className="ambient-track-button";
   b.textContent=track+(i>=0?" · "+RAW[i][1]:"");
   b.disabled=i<0||!available().includes(i)||!song(i).id;
   b.onclick=()=>playAmbient(mode,false,i);
   list.append(b);
  });root.append(list)
 }
}
function playAmbient(mode,next=false,selectedSongIndex=null){
 if(ambientMode===mode&&!next&&selectedSongIndex===null&&state.pending&&state.ready){
  if(state.playing){state.player.pauseVideo();return}
  if(state.paused){state.player.playVideo();return}
 }
 stopOffline();
 const candidates=ambientIndexes(mode);
 if(!candidates.length){ambientMode=null;drawAmbient();message("Không có nguồn bài phù hợp trong playlist. Hãy khôi phục bài mặc định hoặc chọn bài khác.");return}
 if(selectedSongIndex!==null&&candidates.includes(selectedSongIndex)){ambientIndex=candidates.indexOf(selectedSongIndex)}
 else if(ambientMode!==mode){ambientIndex=0}
 else if(next)ambientIndex=(ambientIndex+1)%candidates.length;
 else if(!Number.isInteger(ambientIndex)||ambientIndex<0||ambientIndex>=candidates.length)ambientIndex=0;
 const i=candidates[ambientIndex];
 stop();state.current=i;state.answerVisible=true;persist();redrawCurrent();
 ambientMode=mode;state.part="intro";
 state.pending={token:state.session,id:song(i).id,start:0};state.clipEndAt=null;drawPlaybackButtons();
 drawAmbient();
 message("Đang mở "+(mode==="calm"?"nhạc dạo":"warm-up")+": "+song(i).title+". Phát cả bài.");
 if(state.ready)loadPending();else message("Trình phát YouTube chưa sẵn sàng. Thử bấm lại khi video tải xong.");
}
function stopAmbient(){ambientMode=null;stop();drawAmbient();message("Đã dừng nhạc nền. Chế độ đoán nhạc vẫn mặc định 10 giây.")}
$("ambientCalm").onclick=()=>playAmbient("calm");
$("ambientHype").onclick=()=>playAmbient("hype");
$("ambientNext").onclick=()=>{if(ambientMode)playAmbient(ambientMode,true)};
$("ambientStop").onclick=stopAmbient;
drawAmbient();


// On-device offline library. Audio is imported by the user; YouTube streams are never downloaded.
const OFF_DB="ictu-music-battle-offline-v1",OFF_STORE="audio";
let offDbPromise=null,offRows=[],offCurrent=null,offObjectUrl=null,offTimer=null,offEndAt=null;
const offlineAudio=$("offlineAudio");
function offDb(){
 if(!("indexedDB" in window))return Promise.reject(new Error("Trình duyệt không hỗ trợ IndexedDB."));
 if(!offDbPromise)offDbPromise=new Promise((resolve,reject)=>{
  const req=indexedDB.open(OFF_DB,1);
  req.onupgradeneeded=()=>{if(!req.result.objectStoreNames.contains(OFF_STORE))req.result.createObjectStore(OFF_STORE,{keyPath:"id",autoIncrement:true})};
  req.onsuccess=()=>resolve(req.result);
  req.onerror=()=>reject(req.error||new Error("Không mở được thư viện offline."));
 });
 return offDbPromise;
}
async function offAll(){
 const db=await offDb();
 return new Promise((resolve,reject)=>{const req=db.transaction(OFF_STORE,"readonly").objectStore(OFF_STORE).getAll();req.onsuccess=()=>resolve(req.result||[]);req.onerror=()=>reject(req.error)})
}
async function offGet(id){
 const db=await offDb();
 return new Promise((resolve,reject)=>{const req=db.transaction(OFF_STORE,"readonly").objectStore(OFF_STORE).get(id);req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)})
}
async function offPut(entry){
 const db=await offDb();
 return new Promise((resolve,reject)=>{const tx=db.transaction(OFF_STORE,"readwrite");tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.objectStore(OFF_STORE).put(entry)})
}
async function offDelete(id){
 const db=await offDb();
 return new Promise((resolve,reject)=>{const tx=db.transaction(OFF_STORE,"readwrite");tx.oncomplete=resolve;tx.onerror=()=>reject(tx.error);tx.objectStore(OFF_STORE).delete(id)})
}
function offStatus(str){$("offlineImportStatus").textContent=str}
function offClock(sec){sec=Math.max(0,Math.floor(Number(sec)||0));return (sec>=3600?String(Math.floor(sec/3600)).padStart(2,"0")+":":"")+String(Math.floor(sec%3600/60)).padStart(2,"0")+":"+String(sec%60).padStart(2,"0")}
function offParseChapters(raw){
 const rows=[];for(const line of raw.split(/\r?\n/)){
  const match=line.trim().match(/^(?:(\d{1,2}):)?(\d{1,2}):(\d{2})\s+(.+)$/);
  if(!match)continue;
  const sec=(Number(match[1]||0)*3600)+(Number(match[2])*60)+Number(match[3]);
  if(Number.isFinite(sec)&&match[4].trim())rows.push({at:sec,label:match[4].trim().slice(0,110)});
 }
 return rows.sort((a,b)=>a.at-b.at).filter((e,i,arr)=>i===0||e.at!==arr[i-1].at);
}
function offStopTimer(){if(offTimer!==null){clearTimeout(offTimer);offTimer=null}offEndAt=null}
function stopOffline(){offStopTimer();offlineAudio.pause();offDrawPlayback()}
function offRelease(){stopOffline();offlineAudio.removeAttribute("src");offlineAudio.load();if(offObjectUrl){URL.revokeObjectURL(offObjectUrl);offObjectUrl=null}}
async function offRefresh(){
 try{offRows=await offAll()}catch(e){offStatus(e.message);return}
 const list=$("offlineList");list.replaceChildren();
 const bytes=offRows.reduce((s,e)=>s+(e.size||0),0);
 $("offlineTotal").textContent=offRows.length+" tệp · "+(bytes/1048576).toFixed(1)+" MB";
 if(!offRows.length){let p=document.createElement("p");p.className="hint";p.textContent="Chưa có tệp nào. Nhập nhạc trước khi khởi hành, sau đó thử bật chế độ máy bay.";list.append(p)}
 for(const e of offRows){
  const row=document.createElement("div");row.className="offline-song"+(e.id===offCurrent?" selected":"");
  const label=document.createElement("div");label.className="offline-song-title";label.textContent=e.name;
  const meta=document.createElement("div");meta.className="hint";meta.textContent=(e.size/1048576).toFixed(1)+" MB"+(e.chapters?.length?" · "+e.chapters.length+" mốc":"");
  const buttons=document.createElement("div");buttons.className="offline-song-actions";
  const play=document.createElement("button");play.textContent="▶ Chọn";play.onclick=()=>offChoose(e.id);
  const del=document.createElement("button");del.textContent="Xóa";del.onclick=async()=>{if(!confirm('Xóa tệp "'+e.name+'" khỏi thư viện trên thiết bị?'))return;try{if(offCurrent===e.id){offCurrent=null;offRelease();$("offlineNow").textContent="Chưa chọn bài"}await offDelete(e.id);offStatus("Đã xóa tệp khỏi thư viện.");await offRefresh();offDrawChapters()}catch(error){offStatus("Không xóa được: "+error.message)}};
  buttons.append(play,del);row.append(label,meta,buttons);list.append(row)
 }
}
async function offChoose(id){
 try{
  const entry=await offGet(id);if(!entry?.blob){offStatus("Không tìm thấy tệp.");return}
  offRelease();offCurrent=id;offObjectUrl=URL.createObjectURL(entry.blob);offlineAudio.src=offObjectUrl;offlineAudio.load();
  $("offlineNow").textContent=entry.name;
  $("offlineStart").value=Number(entry.start)||0;
  $("offlineChapterInput").value=entry.chaptersText||"";
  offDrawChapters();await offRefresh();offStatus("Đã chọn: "+entry.name+". Nhấn Phát 10s hoặc Phát cả bài.")
 }catch(e){offStatus("Không mở được nhạc: "+e.message)}
}
function offDrawChapters(){
 const wrap=$("offlineChapterButtons");wrap.replaceChildren();
 const entry=offRows.find(e=>e.id===offCurrent);
 for(const c of entry?.chapters||[]){const b=document.createElement("button");b.type="button";b.textContent=offClock(c.at)+" "+c.label;b.onclick=()=>{$("offlineStart").value=c.at;offPlay(false)};wrap.append(b)}
}
function offDrawPlayback(){
 const playing=!offlineAudio.paused&&!offlineAudio.ended;
 const clip=offEndAt!==null;
 $("offlineClip").textContent=playing&&clip?"❚❚ Tạm dừng":"▶ Phát 10s";
 $("offlineFull").textContent=playing&&!clip?"❚❚ Tạm dừng":"♫ Phát cả bài";
 $("offlineClip").classList.toggle("is-playing",playing&&clip);
 $("offlineFull").classList.toggle("is-playing",playing&&!clip);
 $("offlineClip").setAttribute("aria-pressed",String(playing&&clip));
 $("offlineFull").setAttribute("aria-pressed",String(playing&&!clip));
}
function offScheduleClip(){
 if(offTimer!==null)clearTimeout(offTimer);
 if(offEndAt===null||offlineAudio.paused)return;
 if(offlineAudio.currentTime>=offEndAt){stopOffline();offStatus("Đã phát đủ 10 giây.");return}
 offTimer=setTimeout(offScheduleClip,140);
}
async function offPlay(clip){
 if(offCurrent!==null&&offlineAudio.src&&!offlineAudio.paused&&!offlineAudio.ended&&((clip&&offEndAt!==null)||(!clip&&offEndAt===null))){
  offlineAudio.pause();
  if(offTimer!==null){clearTimeout(offTimer);offTimer=null}
  offDrawPlayback();offStatus("Đã tạm dừng.");return
 }
 if(offCurrent!==null&&offlineAudio.src&&offlineAudio.paused&&offlineAudio.currentTime>0&&!offlineAudio.ended&&((clip&&offEndAt!==null)||(!clip&&offEndAt===null))){
  try{await offlineAudio.play();if(clip)offScheduleClip();offDrawPlayback();offStatus("Đang tiếp tục phát.");return}catch(e){offStatus("Không phát được: "+e.message);return}
 }
 if(offCurrent===null){offStatus("Hãy chọn bài offline trước.");return}
 if(!offlineAudio.src){await offChoose(offCurrent);if(!offlineAudio.src)return}
 // Stop YouTube to avoid simultaneous audio streams.
 ambientMode=null;stop();drawAmbient();
 offStopTimer();
 const sec=Math.max(0,Math.floor(Number($("offlineStart").value)||0));
 if(Number.isFinite(offlineAudio.duration)&&sec>=offlineAudio.duration){offStatus("Mốc bắt đầu nằm ngoài thời lượng tệp.");return}
 try{
  offlineAudio.currentTime=sec;await offlineAudio.play();
  if(clip){offEndAt=sec+10;offScheduleClip()}
  offDrawPlayback();
  offStatus(clip?"Đang phát đoạn 10 giây.":"Đang phát cả bài offline.");
 }catch(e){offStatus("Không phát được tệp: "+e.message)}
}
$("addCurrentOffline").onclick=()=>{$("currentOfflineFile").click()};
$("currentOfflineFile").onchange=async event=>{
 const file=event.target.files?.[0];event.target.value="";
 if(!file)return;
 if(!(file.type.startsWith("audio/")||/\.(mp3|m4a|aac|wav|ogg|opus|flac)$/i.test(file.name))){
  $("quickOfflineStatus").textContent="Tệp không phải định dạng âm thanh hỗ trợ.";return
 }
 const chosen=song(state.current);
 $("quickOfflineStatus").textContent="Đang lưu vào thư viện Offline…";
 try{
  await offPut({name:chosen.title+" – "+chosen.artist+" ("+file.name+")",size:file.size,blob:file,createdAt:Date.now(),start:0,chapters:[],chaptersText:"",linkedSong:chosen.title});
  await offRefresh();
  $("quickOfflineStatus").textContent="Đã lưu: "+chosen.title+". Mở tab Offline để phát không cần mạng.";
 }catch(error){$("quickOfflineStatus").textContent="Không thể lưu tệp. Kiểm tra dung lượng trống và quyền lưu của trình duyệt."}
};
$("offlineFiles").onchange=async event=>{
 const files=[...event.target.files];if(!files.length)return;
 let count=0;const problems=[];
 offStatus("Đang lưu "+files.length+" tệp vào thiết bị…");
 for(const f of files){
  if(!(f.type.startsWith("audio/")||/\.(mp3|m4a|aac|wav|ogg|opus|flac)$/i.test(f.name))){problems.push(f.name+": không phải âm thanh");continue}
  try{await offPut({name:f.name,size:f.size,blob:f,createdAt:Date.now(),start:0,chapters:[],chaptersText:""});count++}
  catch(e){problems.push(f.name+": "+e.message)}
 }
 event.target.value="";await offRefresh();offStatus("Đã lưu "+count+"/"+files.length+" tệp."+(problems.length?" Lỗi: "+problems.join("; ").slice(0,300):"")+" Nên thử chế độ máy bay trước giờ lên xe.")
};
$("offlineClip").onclick=()=>offPlay(true);
$("offlineFull").onclick=()=>offPlay(false);
$("offlinePause").onclick=()=>{stopOffline();offStatus("Đã dừng nhạc.")};
$("offlineSeekStart").onclick=()=>{if(offCurrent!==null){const sec=Math.max(0,Math.floor(Number($("offlineStart").value)||0));offlineAudio.currentTime=sec}};
$("offlineSaveChapters").onclick=async()=>{
 if(offCurrent===null){offStatus("Hãy chọn tệp mix trước.");return}
 const text=$("offlineChapterInput").value,chapters=offParseChapters(text);
 if(text.trim()&&!chapters.length){offStatus("Chưa tìm thấy mốc hợp lệ. Ví dụ: 04:09 Tên bài");return}
 try{const entry=await offGet(offCurrent);if(!entry)return;entry.chaptersText=text;entry.chapters=chapters;await offPut(entry);await offRefresh();offDrawChapters();offStatus("Đã lưu "+chapters.length+" mốc trong tệp mix.")}catch(e){offStatus("Không lưu được các mốc: "+e.message)}
};
offlineAudio.ontimeupdate=()=>{
 $("offlineClock").textContent=offClock(offlineAudio.currentTime)+" / "+offClock(offlineAudio.duration);
 if(offEndAt!==null&&offlineAudio.currentTime>=offEndAt){stopOffline();offStatus("Đã phát đủ 10 giây.")}
};
offlineAudio.onended=()=>{offStopTimer();offDrawPlayback();offStatus("Đã phát hết tệp.")};
offlineAudio.onplay=()=>{ambientMode=null;stop();drawAmbient();offDrawPlayback()};
offlineAudio.onpause=()=>{if(offTimer!==null){clearTimeout(offTimer);offTimer=null}offDrawPlayback()};
function offNetwork(){
 const online=navigator.onLine;$("offlineNetwork").textContent=online?"Đang có mạng":"Thiết bị đang offline";
}
window.addEventListener("online",offNetwork);window.addEventListener("offline",offNetwork);
offNetwork();offDrawPlayback();offRefresh();


/* Pull down from the very top to refresh the installed PWA and its application shell.
   Local settings and offline audio use localStorage/IndexedDB and are not cleared. */
(function initPullToRefresh(){
 const panel=document.getElementById("pullRefresh");
 const icon=document.getElementById("pullRefreshIcon");
 const label=document.getElementById("pullRefreshText");
 if(!panel||!icon||!label)return;
 const LIMIT=76,MAX=116;
 let origin=0,tracking=false,distance=0,updating=false,hideHandle=null;
 function show(px,text,ready=false){
  panel.classList.add("visible");
  panel.classList.toggle("ready",ready);
  panel.style.setProperty("--pull",Math.max(0,Math.min(MAX,px))+"px");
  icon.textContent=ready?"↻":"↓";
  label.textContent=text;
 }
 function dismiss(delay=0){
  if(hideHandle!==null)clearTimeout(hideHandle);
  hideHandle=setTimeout(()=>{if(!updating){panel.classList.remove("visible","ready");panel.style.setProperty("--pull","0px")}},delay);
 }
 async function refresh(){
  if(updating)return;
  updating=true;panel.classList.add("busy");
  show(64,"Đang kiểm tra phiên bản mới…",true);icon.textContent="↻";
  if(!navigator.onLine){label.textContent="Đang offline. Chưa thể kiểm tra cập nhật.";updating=false;panel.classList.remove("busy");dismiss(2100);return}
  try{
   // Verify that the app origin is reachable before reloading; a forced
   // offline reload would not retrieve a new build.
   const check=await fetch("./index.html?update="+Date.now(),{cache:"no-store"});
   if(!check.ok)throw new Error("network unavailable");
   if("serviceWorker" in navigator){
    const reg=await navigator.serviceWorker.getRegistration();
    if(reg){
     let changed=false;
     const change=()=>{changed=true};
     navigator.serviceWorker.addEventListener("controllerchange",change,{once:true});
     await reg.update();
     const pending=reg.waiting;
     if(pending)pending.postMessage({type:"SKIP_WAITING"});
     if(reg.installing||reg.waiting){
      await new Promise(resolve=>{
       let done=false;
       const finish=()=>{if(done)return;done=true;resolve()};
       const current=reg.installing||reg.waiting;
       current?.addEventListener("statechange",()=>{if(current.state==="activated"||current.state==="redundant")finish()});
       navigator.serviceWorker.addEventListener("controllerchange",finish,{once:true});
       setTimeout(finish,4000);
      });
     }
     navigator.serviceWorker.removeEventListener("controllerchange",change);
    }
   }
   label.textContent="Đã kiểm tra. Đang tải lại ứng dụng…";
   // Cache version is upgraded on each release; SW claims clients on activation.
   window.location.reload();
  }catch(error){
   label.textContent="Không kiểm tra được cập nhật. Kiểm tra kết nối mạng.";
   updating=false;panel.classList.remove("busy");dismiss(2500);
  }
 }
 document.addEventListener("touchstart",event=>{
  if(updating||event.touches.length!==1||window.scrollY>2)return;
  if(event.target.closest("input, textarea, select, audio, video, iframe, dialog, .songlist"))return;
  origin=event.touches[0].clientY;tracking=true;distance=0;
 },{passive:true});
 document.addEventListener("touchmove",event=>{
  if(!tracking||event.touches.length!==1)return;
  const dy=event.touches[0].clientY-origin;
  if(dy<0){tracking=false;dismiss();return}
  if(window.scrollY>2){tracking=false;dismiss();return}
  distance=Math.min(MAX,dy*.58);
  if(dy>8){if(event.cancelable)event.preventDefault();show(distance,distance>=LIMIT?"Thả tay để cập nhật":"Kéo thêm để cập nhật",distance>=LIMIT)}
 },{passive:false});
 document.addEventListener("touchend",()=>{
  if(!tracking)return;
  tracking=false;
  if(distance>=LIMIT)refresh();
  else dismiss();
  distance=0;
 },{passive:true});
 document.addEventListener("touchcancel",()=>{tracking=false;distance=0;dismiss()},{passive:true});
})();
