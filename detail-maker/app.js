{
/* ───────── 업종별 내용. 칸 이름과 예시 글을 여기서 바꿉니다 ───────── */
const LB={food:['완성 사진','재료 · 단면','구성품 · 포장','조리하는 모습','먹는 모습','만드는 곳'],fresh:['대표 사진','가까이 찍은 사진','포장 상태','산지 · 작업 모습','요리한 모습','생산자'],cafe:['제품 사진','내리는 모습','한 잔 완성','원료 · 색','포장 · 구성','작업실'],
cloth:['대표 사진','착용 앞모습','착용 옆 · 뒷모습','원단 가까이','단추 · 바느질','다른 색상'],bag:['대표 사진','소재 · 바느질','착용 모습','안쪽 · 수납','다른 색상','포장 상태'],jewel:['대표 사진','착용 모습','가까이 찍은 사진','옆 · 뒤 모양','다른 색 · 소재','선물 포장'],
beauty:['제품 사진','바르는 모습','제형 · 질감','성분 원료','놓인 분위기','포장 · 구성'],kids:['제품 사진','소재 · 바느질','노는 모습','크기 비교','다른 색 · 옷','포장 상태'],pet:['제품 사진','재료 · 만드는 모습','먹는 · 쓰는 모습','크기 비교','다른 맛 · 색','포장 상태'],
furn:['놓인 공간','연결 · 마감','다른 공간','크기가 보이는 사진','다른 색 · 구성','조립하는 모습'],living:['제품 사진','놓인 공간','가까이 찍은 사진','쓰는 모습','다른 종류','선물 포장'],elec:['제품 사진','버튼 · 단자','쓰는 모습','크기 비교','구성품','다른 색상'],edu:['수업 모습','실습 · 결과물','교재 · 온라인 화면','강의실','강사','수강생 작품'],con:['상담 모습','분석 자료','진행 과정','사무실 · 미팅룸','담당자','결과 보고서'],
etc:['대표 사진','놓인 모습','가까이 찍은 사진','쓰는 모습','다른 종류','포장 상태']};
const IND={
food:{n:'가공식품 · 밀키트',d:'bold',ph:['food1','food2','food3'],nt:'food',
 name:'해물 순두부찌개 밀키트',hook:'끓이기만 하면\n얼큰한 한 그릇',brand:'오늘냄비',price:'12,900원',sub:'새우와 바지락, 몽글한 순두부를 한 상자에 담았습니다.',
 hooks:['오늘 저녁은\n냄비 하나면 끝','장 안 봐도\n차려지는 저녁','뜯고 끓이면\n집밥 한 상'],
 ct:'이런 날 꺼내 드세요',c:['퇴근하고 장 볼 힘이 없는 날','혼자 먹어도 제대로 먹고 싶은 날','갑자기 손님이 온 날'],
 pt:'맛있는 이유',p:[['손질 끝난 해물','새우와 바지락을 씻고 손질해 담았습니다. 봉지만 뜯으면 됩니다.'],['칼칼한 양념장','고춧가루를 기름에 볶아 만든 양념장이라 국물이 진합니다.'],['15분이면 완성','물 붓고 순서대로 넣기만 하세요. 요리가 처음이어도 괜찮습니다.']],
 mt:'맛을 미리 알려 드려요',m:[['매운맛','순해요','매워요',4],['국물 양','자작해요','넉넉해요',4],['조리 난이도','쉬워요','어려워요',1]],
 tt:'한 상자에 들어 있어요',t:'구성품 | 양\n순두부 | 350g\n손질 해물 | 180g\n채소 모둠 | 150g\n양념장 | 120g\n날달걀 | 들어 있지 않아요',
 st:'집에서 이렇게 드세요',s:['냄비에 양념장과 물 400ml를 넣고 끓입니다','해물과 채소를 넣고 5분 더 끓입니다','순두부와 달걀을 넣고 한소끔 끓이면 완성'],
 it:'구매 전 확인하세요',i:[['내용량','2인분 · 800g'],['보관 방법','받은 즉시 냉장 보관'],['소비기한','제조일부터 5일'],['알레르기','새우, 조개류, 대두, 밀 포함']],
 q:[['냉동 보관해도 되나요?','순두부는 얼리면 식감이 달라집니다. 냉장 보관하고 기한 안에 드세요.'],['아이도 먹을 수 있나요?','매운 편입니다. 양념장을 절반만 넣으면 순해집니다.'],['달걀도 들어 있나요?','달걀은 깨질 수 있어 넣지 않았습니다. 집에 있는 달걀을 준비해 주세요.']],
 r:'냄비 하나로 차리는 저녁을 만듭니다',rd:'장보기와 손질에 쓰는 시간을 줄여 드리고 싶었습니다. 재료를 고르고 씻고 써는 일은 저희가 하고, 끓이는 즐거움만 남겨 두었습니다.'},
fresh:{n:'농수산물',d:'bold',cl:2,ph:['soban'],nt:'fresh',
 name:'반건조 참조기 10마리',hook:'바람에 말려\n쫀득한 조기',brand:'소반',price:'39,000원',sub:'한 마리씩 손질해 말린 뒤 급속으로 얼렸습니다.',
 hooks:['오늘 잡아\n내일 식탁으로','산지에서\n바로 보내 드립니다','못생겨도\n맛은 그대로'],
 ct:'이런 분께 권해요',c:['비린내 때문에 생선을 망설이던 분','한 끼에 한 마리씩 꺼내 드실 분','부모님께 드릴 선물을 찾는 분'],
 pt:'다른 점은 손질입니다',p:[['한 마리씩 따로','낱개로 포장해 먹을 만큼만 꺼내면 됩니다.'],['비늘과 내장 손질','받아서 바로 구울 수 있게 다듬었습니다.'],['적당한 소금 간','밥반찬으로 드시기 좋게 간을 맞췄습니다.']],
 mt:'이런 맛이에요',m:[['짠맛','심심해요','짭짤해요',3],['살의 식감','부드러워요','쫀득해요',4],['손질 정도','그대로','손질 완료',5]],
 tt:'크기를 골라 주세요',t:'구분 | 한 마리 길이 | 수량\n알뜰 | 17cm 안팎 | 10마리\n중간 | 20cm 안팎 | 10마리\n선물용 | 23cm 안팎 | 10마리',
 st:'맛있게 굽는 법',s:['전날 밤 냉장실로 옮겨 천천히 녹입니다','물기를 닦고 중간 불에서 앞뒤로 굽습니다','속까지 익도록 뚜껑을 덮고 3분 더 둡니다'],
 it:'받기 전에 확인하세요',i:[['원산지','원산지를 적어 주세요'],['중량','10마리 · 약 900g'],['보관 방법','영하 18도 이하 냉동 보관'],['발송 방법','아이스박스 포장']],
 q:[['해동한 것을 다시 얼려도 되나요?','맛과 식감이 떨어집니다. 드실 만큼만 꺼내 주세요.'],['크기가 모두 같은가요?','자연에서 난 것이라 한 마리마다 조금씩 다릅니다.'],['녹아서 도착하면 어떻게 하나요?','받으신 날 사진과 함께 연락 주시면 확인 후 다시 보내 드립니다.']],
 r:'먹을 사람을 생각하며 고릅니다',rd:'우리 집 밥상에 올릴 수 있는 것만 보냅니다. 상태가 좋지 않은 날에는 발송을 하루 미루고 먼저 연락드립니다.'},
cafe:{n:'커피 · 디저트',d:'mag',cl:3,ph:['cof1','cof2','cof3'],nt:'food',
 name:'아침 블렌드 원두 200g',hook:'첫 모금에\n아침이 열립니다',brand:'모닝로스터리',price:'16,000원',sub:'고소한 견과 향으로 시작해 은은한 단맛으로 끝납니다.',
 hooks:['매일 마셔도\n물리지 않는 커피','주문한 날\n볶아서 보냅니다','오후 세 시를\n기다리게 하는 맛'],
 ct:'이런 커피를 찾으셨다면',c:['신맛이 강한 커피가 부담스러운 분','우유를 넣어 드시는 분','매일 한 잔씩 내려 마시는 분'],
 pt:'한 봉지에 담은 것',p:[['주문받고 볶습니다','만들어 두지 않고 주문을 모아 볶습니다.'],['고소하고 둥근 맛','볶은 견과와 캐러멜이 떠오르는 맛입니다.'],['원하는 굵기로','원두 그대로, 또는 쓰시는 도구에 맞춰 갈아 드립니다.']],
 mt:'맛의 균형',m:[['산미','낮아요','높아요',2],['단맛','은은해요','진해요',4],['무게감','가벼워요','묵직해요',4]],
 tt:'도구별로 이렇게 갈아 드려요',t:'도구 | 굵기 | 물 온도\n핸드드립 | 굵은 소금 | 90~92도\n모카포트 | 고운 설탕 | 약한 불\n프렌치프레스 | 굵은 후추 | 93도',
 st:'집에서 내리는 법',s:['원두 20g을 갈아 필터에 담습니다','뜨거운 물을 조금 부어 30초 뜸을 들입니다','물 300ml를 세 번에 나눠 붓습니다'],
 it:'제품 정보',i:[['용량','200g'],['볶음 정도','중간보다 조금 진하게'],['원두 구성','브라질, 콜롬비아'],['보관 방법','밀봉해 서늘한 곳에']],
 q:[['언제 볶은 원두인가요?','주문하신 뒤에 볶아 보냅니다. 볶은 날짜는 봉투에 적혀 있습니다.'],['갈아서 받을 수 있나요?','주문할 때 쓰시는 도구를 골라 주세요.'],['언제까지 마시는 게 좋나요?','볶은 날부터 한 달 안에 드시면 향이 좋습니다.']],
 r:'동네 아침을 여는 작은 로스터리',rd:'매일 아침 볶고, 볶은 날 맛을 봅니다. 맛이 달라진 날에는 판매하지 않습니다.'},
cloth:{n:'의류',d:'mag',cl:4,ph:['sh1','sh3'],nt:'cloth',
 name:'데일리 옥스퍼드 셔츠',hook:'월요일에도\n주말에도 입는 셔츠',brand:'핏룸',price:'59,000원',sub:'도톰한 옥스퍼드 면으로 만든 여유 있는 셔츠입니다.',
 hooks:['다리지 않아도\n단정한 옷','한 벌로\n세 가지 차림','입을수록\n내 몸에 맞는 옷'],
 ct:'이런 분께 잘 맞아요',c:['셔츠가 몸에 붙는 느낌이 싫은 분','출근복과 평상복을 나누고 싶지 않은 분','자주 빨아 입는 옷이 필요한 분'],
 pt:'자주 손이 가는 이유',p:[['비침 걱정 없는 두께','도톰한 면이라 한 장만 입어도 괜찮습니다.'],['넉넉한 어깨와 품','안에 티셔츠를 입어도 답답하지 않습니다.'],['빼입기 좋은 길이','앞뒤 길이가 달라 바지 밖으로 내어도 단정합니다.']],
 mt:'입어 보기 전에',m:[['두께','얇아요','도톰해요',4],['비침','없어요','있어요',1],['신축성','없어요','좋아요',2],['품','딱 맞아요','넉넉해요',4]],
 tt:'사이즈 (cm)',t:'사이즈 | 어깨 | 가슴 | 소매 | 총장\nM | 47 | 56 | 60 | 74\nL | 49 | 59 | 61 | 76\nXL | 51 | 62 | 62 | 78',
 st:'오래 입는 법',s:['단추를 채우고 뒤집어 찬물에 빱니다','건조기 대신 그늘에서 말립니다','조금 덜 말랐을 때 손으로 펴 줍니다'],
 it:'옷 정보',i:[['소재','면 100%'],['색상','하늘색, 흰색, 남색'],['모델 정보','키 178cm · L 착용'],['계절','봄, 가을, 겨울']],
 q:[['어떤 사이즈를 사야 하나요?','자주 입는 셔츠를 펼쳐 가슴 너비를 재고 표와 비교해 주세요.'],['빨면 줄어드나요?','면 소재라 조금 줄 수 있습니다. 찬물 세탁과 자연 건조를 권합니다.'],['사이즈 교환이 되나요?','입지 않고 상표가 붙어 있으면 교환해 드립니다.']],
 r:'매일 입을 옷만 만듭니다',rd:'유행보다 손이 가는 옷을 만들고 싶었습니다. 직접 입고 빨아 보며 어깨와 길이를 고쳤습니다.'},
bag:{n:'가방 · 신발 · 잡화',d:'mag',ph:['bag1','bag2','bag3'],nt:'bag',
 name:'루나 하프문 숄더백',hook:'어깨에 걸면\n반달이 됩니다',brand:'벨로 아틀리에',price:'168,000원',sub:'둥근 선 하나로 완성한 카멜색 가죽 가방입니다.',
 hooks:['매일 들어도\n질리지 않는 선','가볍게 메고\n넉넉하게 담고','시간이 지날수록\n깊어지는 색'],
 ct:'이런 가방을 찾으셨다면',c:['출근과 주말에 함께 들 가방이 필요한 분','로고가 크지 않은 가방을 좋아하는 분','오래 쓸 가죽 가방을 찾는 분'],
 pt:'오래 드는 이유',p:[['몸에 붙는 곡선','옆구리에 자연스럽게 닿는 둥근 모양이라 오래 메도 편합니다.'],['부드러운 소가죽','결이 고운 가죽을 골랐습니다. 쓸수록 색이 깊어집니다.'],['넉넉한 안쪽','휴대폰, 장지갑, 파우치가 함께 들어갑니다.']],
 mt:'들어 보기 전에',m:[['무게','가벼워요','묵직해요',2],['가죽','부드러워요','단단해요',2],['수납','간단해요','넉넉해요',4]],
 tt:'이만큼 들어가요',t:'넣는 물건 | 들어가나요\n휴대폰 · 장지갑 | 네\n500ml 물병 | 눕혀서 가능\n태블릿 11인치 | 아니요\n작은 우산 | 네',
 st:'오래 쓰는 법',s:['비에 젖으면 마른 천으로 바로 닦아 주세요','쓰지 않을 때는 종이를 채워 모양을 잡아 주세요','직사광선을 피해 천 주머니에 보관해 주세요'],
 it:'크기와 소재',i:[['크기','가로 28 × 세로 24 × 폭 8cm'],['무게','약 520g'],['소재','소가죽, 안감 면'],['색상','카멜, 초콜릿, 아이보리']],
 q:[['끈 길이를 조절할 수 있나요?','버클로 세 단계까지 조절됩니다.'],['가죽에 자국이 있어요.','천연 가죽이라 주름과 결이 조금씩 다릅니다.'],['선물 포장이 되나요?','주문할 때 요청 사항에 적어 주세요.']],
 r:'한 사람이 끝까지 만듭니다',rd:'재단부터 마지막 바느질까지 한 사람이 맡습니다. 그래서 많이 만들지 못하지만, 하나하나 확인하고 보냅니다.'},
jewel:{n:'주얼리 · 시계',d:'dark',ph:['ring1','lua','neck'],nt:'jewel',
 name:'오벌 시그넷 링',hook:'이름 하나를\n새기는 반지',brand:'메종 루아',price:'298,000원',sub:'둥근 면 위에 머리글자를 새겨 드리는 금반지입니다.',
 hooks:['매일 끼는\n단 하나의 반지','작게 빛나서\n오래 남는 선물','오늘을 기억할\n작은 표시'],
 ct:'이런 순간에',c:['오래 기억할 선물을 찾을 때','나에게 주는 첫 반지를 고를 때','옷을 가리지 않는 하나가 필요할 때'],
 pt:'가까이 볼수록',p:[['무료 각인','머리글자 두 글자까지 새겨 드립니다.'],['도톰한 앞면','빛을 부드럽게 받도록 면을 살짝 둥글렸습니다.'],['편한 안쪽','손가락에 닿는 안쪽을 둥글게 깎았습니다.']],
 mt:'손에 끼면',m:[['두께','가늘어요','도톰해요',4],['광택','은은해요','반짝여요',4],['존재감','조용해요','뚜렷해요',3]],
 tt:'반지 호수 찾기',t:'호수 | 안쪽 둘레\n9호 | 약 49mm\n11호 | 약 51mm\n13호 | 약 53mm\n15호 | 약 55mm',
 st:'오래 빛나게 쓰는 법',s:['향수와 화장품을 바른 뒤에 착용해 주세요','수영장과 사우나에서는 빼 주세요','부드러운 천으로 닦아 따로 보관해 주세요'],
 it:'제품 정보',i:[['소재','18K 골드'],['중량','약 5.2g'],['앞면 크기','가로 11 × 세로 13mm'],['제작 기간','주문 후 7일']],
 q:[['내 호수를 몰라요.','실로 손가락을 감아 둘레를 재고 표와 비교해 주세요.'],['각인한 반지도 반품되나요?','주문 제작이라 어렵습니다. 글자를 한 번 더 확인해 주세요.'],['보증서가 있나요?','소재와 중량을 적은 보증서를 함께 드립니다.']],
 r:'작은 것을 오래 만집니다',rd:'반지 하나를 다듬고 광을 내는 데 하루가 걸립니다. 매일 몸에 닿는 물건이라 안쪽부터 만듭니다.'},
beauty:{n:'뷰티 · 화장품',d:'info',ph:['amp1','amp2','amp3'],nt:'beauty',
 name:'영하의 코랄 앰플 30ml',hook:'찬 바람 부는 날\n먼저 바르는 앰플',brand:'하루온',price:'34,000원',sub:'겨울 외출 전, 건조한 볼에 촉촉함을 채워 줍니다.',
 hooks:['세안 후\n첫 단계를 바꾸세요','당기는 오후를\n촉촉하게','가볍게 발라\n오래 촉촉하게'],
 ct:'이런 분께 권해요',c:['세안 뒤 볼이 당기는 분','크림만으로 부족하다고 느끼는 분','끈적이는 앰플이 불편했던 분'],
 pt:'이런 점이 달라요',p:[['가볍게 스며요','끈적임이 적어 아침 화장 전에 바르기 좋습니다.'],['판테놀을 담았어요','건조한 피부에 수분감을 더하는 성분입니다.'],['한 방울씩 덜어요','스포이트로 필요한 만큼만 깔끔하게 씁니다.']],
 mt:'바르면 이런 느낌',m:[['제형','물 같아요','쫀쫀해요',3],['촉촉함','산뜻해요','촉촉해요',4],['향','없어요','뚜렷해요',2]],
 tt:'피부에 맞게 쓰세요',t:'피부 | 양 | 바르는 때\n건성 | 3~4방울 | 아침, 저녁\n복합성 | 2~3방울 | 저녁\n지성 | 1~2방울 | 건조한 곳에만',
 st:'이렇게 바르세요',s:['세안 후 토너로 피부 결을 정돈합니다','2~3방울을 덜어 볼부터 펴 바릅니다','손바닥으로 감싸 흡수시킨 뒤 크림을 바릅니다'],
 it:'제품 정보',i:[['용량','30ml'],['주요 성분','판테놀, 당근씨오일'],['사용 기한','개봉 후 12개월'],['주의사항','상처 부위에는 바르지 마세요']],
 q:[['민감한 피부도 쓸 수 있나요?','팔 안쪽에 먼저 발라 보고 이상이 없을 때 사용해 주세요.'],['아침에도 발라도 되나요?','네. 소량을 바르고 흡수된 뒤 자외선 차단제를 발라 주세요.'],['다른 제품과 함께 써도 되나요?','묽은 제품부터 차례로 바르시면 됩니다.']],
 r:'기온을 보고 만드는 화장품',rd:'같은 피부도 영하 5도와 영상 20도에는 다릅니다. 하루온은 날씨에 맞춰 고르는 기초 화장품을 만듭니다.'},
kids:{n:'유아 · 완구',d:'soft',ph:['fox1','fox2','fox3'],nt:'kids',
 name:'목도리 여우 루루',hook:'오늘부터\n우리 아이 짝꿍',brand:'다락숲',price:'39,000원',sub:'목도리를 두른 여우 인형, 루루를 소개합니다.',
 hooks:['처음 이름을\n지어 준 친구','잠들 때까지\n곁에 있을게요','놀다 보면\n스스로 해내요'],
 ct:'이런 아이에게',c:['잠들 때 안을 친구가 필요한 아이','단추와 매듭을 연습하는 아이','인형에게 이야기를 들려주는 아이'],
 pt:'아이가 좋아하는 이유',p:[['안기 좋은 크기','아이 품에 쏙 들어오는 크기로 만들었습니다.'],['갈아입는 옷','멜빵바지와 목도리를 벗기고 입히며 놀 수 있습니다.'],['손으로 꿰맨 얼굴','눈과 코를 실로 수놓았습니다.']],
 mt:'만져 보면',m:[['촉감','매끈해요','폭신해요',5],['무게','가벼워요','묵직해요',2],['속 채움','말랑해요','단단해요',3]],
 tt:'함께 들어 있어요',t:'구성품 | 수량\n여우 인형 루루 | 1개\n멜빵바지 | 1벌\n목도리 | 1개\n이름표 카드 | 1장',
 st:'이렇게 놀아요',s:['이름을 불러 주고 인사해요','옷을 갈아입히며 단추를 연습해요','자기 전에 하루 이야기를 나눠요'],
 it:'부모님이 확인하세요',i:[['크기','키 32cm'],['소재','겉감 면, 솜 폴리에스터'],['권장 나이','36개월 이상'],['KC 인증번호','인증번호를 적어 주세요']],
 q:[['세탁기에 돌려도 되나요?','찬물에 손으로 빨고 그늘에서 말려 주세요.'],['단추를 삼킬 위험은 없나요?','작은 부속이 있어 36개월 이상 아이에게 권합니다.'],['선물 포장이 되나요?','주문할 때 요청 사항에 적어 주세요.']],
 r:'다락방에서 태어난 친구들',rd:'우리 아이에게 주려고 만든 인형이 시작이었습니다. 지금도 얼굴은 한 땀씩 손으로 수놓습니다.'},
pet:{n:'반려동물',d:'soft',cl:1,ph:['pet1','pet3'],nt:'etc',
 name:'오븐에 구운 귀리 쿠키',hook:'봉지 소리에\n먼저 달려와요',brand:'먼치클럽',price:'9,800원',sub:'귀리와 고구마로 반죽해 바삭하게 구운 간식입니다.',
 hooks:['오늘 산책 뒤엔\n이걸로 약속','읽을 수 있는\n재료만 넣었어요','꼬리가 먼저\n알아보는 맛'],
 ct:'이런 친구에게',c:['산책 뒤 칭찬 간식이 필요한 친구','딱딱한 간식을 어려워하는 친구','처음 간식을 먹어 보는 친구'],
 pt:'안심하고 주는 이유',p:[['재료를 모두 적었어요','무엇이 들어 있는지 봉투 앞면에서 볼 수 있습니다.'],['손으로 빚어요','작은 양을 직접 반죽하고 굽습니다.'],['반으로 뚝','작은 친구에게는 부러뜨려 나눠 주기 좋습니다.']],
 mt:'이런 간식이에요',m:[['단단함','부드러워요','단단해요',3],['냄새','약해요','진해요',3],['한 개 크기','작아요','커요',2]],
 tt:'하루에 이만큼',t:'몸무게 | 하루 양\n5kg 아래 | 1개\n5~10kg | 2개\n10kg 이상 | 3개',
 st:'이렇게 급여하세요',s:['처음에는 반 개만 주고 반응을 봅니다','물을 함께 준비해 주세요','먹는 동안 곁에서 지켜봐 주세요'],
 it:'보호자가 확인하세요',i:[['중량','150g'],['재료','귀리, 고구마, 코코넛 오일'],['급여 대상','생후 6개월 이상'],['보관 방법','개봉 후 냉장, 2주 안에']],
 q:[['사료 대신 먹여도 되나요?','간식입니다. 주식은 따로 챙겨 주세요.'],['알레르기가 있는 아이는요?','재료를 확인하고, 걱정되면 수의사와 먼저 상의해 주세요.'],['고양이도 먹을 수 있나요?','강아지를 위해 만든 간식입니다.']],
 r:'우리 집 강아지가 먼저 먹습니다',rd:'함께 사는 강아지에게 줄 간식을 직접 굽다가 시작했습니다. 새로운 맛은 늘 우리 집에서 먼저 확인합니다.'},
furn:{n:'가구 · 인테리어',d:'info',cl:2,ph:['sf1','sf2','sf3'],nt:'furn',
 name:'조인트 원목 3단 선반',hook:'나사 몇 개로\n방이 정리됩니다',brand:'조인트',price:'129,000원',sub:'원목 봉과 연결 부품만으로 세우는 선반입니다.',
 hooks:['좁은 현관도\n제자리를 찾아요','이사할 때마다\n모양을 바꾸는 가구','벽을 뚫지 않고\n공간을 만드세요'],
 ct:'이런 공간에',c:['신발과 가방이 쌓이는 현관','벽에 못을 박을 수 없는 집','자주 배치를 바꾸는 방'],
 pt:'튼튼하고 간단하게',p:[['원목 봉','손에 닿는 부분을 둥글게 다듬었습니다.'],['끼우고 조이면 끝','연결 부품에 봉을 끼우고 나사를 조입니다.'],['나중에 더하기','봉과 부품을 더해 옆으로 넓힐 수 있습니다.']],
 mt:'들이기 전에',m:[['조립 난이도','쉬워요','어려워요',2],['무게','가벼워요','묵직해요',2],['차지하는 공간','좁아요','넓어요',2]],
 tt:'크기 (cm)',t:'부분 | 크기\n전체 | 가로 60 × 깊이 35 × 높이 120\n선반 한 칸 | 가로 54 × 깊이 30\n칸 사이 높이 | 38',
 st:'조립하는 순서',s:['바닥에 봉과 부품을 크기별로 놓습니다','아래 칸부터 봉을 끼웁니다','흔들리지 않게 나사를 고르게 조입니다'],
 it:'제품 정보',i:[['소재','참나무 원목, 연결 부품 ABS'],['무게','약 7kg'],['견디는 무게','한 칸 약 10kg'],['조립 시간','둘이서 약 20분']],
 q:[['설치도 해 주시나요?','직접 조립하는 제품입니다. 설명서와 공구를 함께 드립니다.'],['바닥이 긁히지 않나요?','봉 아래에 붙이는 보호 패드를 넣어 드립니다.'],['조립한 뒤에도 반품되나요?','조립 흔적이 남으면 어렵습니다. 크기를 먼저 재어 주세요.']],
 r:'고쳐 쓰는 가구를 만듭니다',rd:'부품 하나가 망가졌다고 가구를 버리지 않도록, 모든 부품을 따로 살 수 있게 했습니다.'},
living:{n:'리빙 · 향 · 선물',d:'mag',cl:2,ph:['can1','can2','can3'],nt:'chem',
 name:'서재의 밤 향초 220g',hook:'책장을 넘기는\n저녁의 냄새',brand:'향서',price:'42,000원',sub:'오래된 종이와 나무 책상이 떠오르는 향입니다.',
 hooks:['불을 낮추면\n시작되는 시간','집에 들어설 때\n반기는 향','말 대신\n건네는 선물'],
 ct:'이런 저녁에',c:['하루를 조용히 끝내고 싶을 때','집들이 선물을 고를 때','방의 분위기를 바꾸고 싶을 때'],
 pt:'방에 두면 좋은 이유',p:[['낮고 잔잔한 향','삼나무와 바닐라가 은은하게 퍼집니다.'],['작은 방에 알맞게','침실이나 서재 한 곳을 채우는 크기입니다.'],['유리잔은 다시 쓰기','다 쓴 뒤 씻어 연필꽂이로 쓰셔도 좋습니다.']],
 mt:'향을 미리 설명하면',m:[['향의 세기','은은해요','진해요',2],['달콤함','적어요','많아요',2],['따뜻함','시원해요','따뜻해요',4]],
 tt:'향이 바뀌는 순서',t:'때 | 느껴지는 향\n처음 | 종이, 베르가못\n30분 뒤 | 삼나무\n마지막 | 바닐라, 머스크',
 st:'처음 켜는 날',s:['심지를 5mm로 자릅니다','윗면이 모두 녹을 때까지 켜 둡니다','뚜껑을 덮어 불을 끕니다'],
 it:'제품 정보',i:[['용량','220g'],['향','삼나무, 종이, 바닐라'],['타는 시간','약 40시간'],['주의사항','켜 둔 채 자리를 비우지 마세요']],
 q:[['그을음이 생겨요.','심지를 5mm로 자르고 바람이 없는 곳에서 켜 주세요.'],['선물 포장이 되나요?','종이 상자에 담아 드립니다. 카드 문구도 적어 드립니다.'],['다 쓴 잔은 어떻게 하나요?','따뜻한 물로 남은 왁스를 닦아 내고 다시 쓰세요.']],
 r:'향을 글처럼 읽는 가게',rd:'향마다 짧은 글을 한 편씩 붙입니다. 어떤 장면에서 맡으면 좋을지 상상하며 고르시도록 했습니다.'},
elec:{n:'전자 · 생활가전',d:'dark',cl:2,ph:['spk'],nt:'elec',
 name:'투명 미니 스피커',hook:'속까지 보이는\n작은 스피커',brand:'픽셀팝',price:'48,000원',sub:'부품이 비치는 투명한 몸체에 소리를 담았습니다.',
 hooks:['책상 위\n작은 공연장','꺼내서 누르면\n바로 음악','작아서\n어디든 갑니다'],
 ct:'이런 분께',c:['책상 위에 놓을 작은 스피커를 찾는 분','여행 가방에 넣어 다니실 분','색이 예쁜 소품을 좋아하는 분'],
 pt:'작지만 갖췄습니다',p:[['버튼 네 개로 끝','전원, 재생, 소리 크기만 남겼습니다.'],['손잡이 고리','가방이나 손목에 걸 수 있습니다.'],['투명한 몸체','안쪽 부품이 그대로 보이는 디자인입니다.']],
 mt:'이런 제품이에요',m:[['크기','작아요','커요',1],['소리 크기','조용해요','커요',3],['사용 난이도','쉬워요','어려워요',1]],
 tt:'주요 사양',t:'항목 | 내용\n연결 방식 | 블루투스\n충전 단자 | USB-C\n재생 시간 | 시간을 적어 주세요\n크기 | 8 × 8 × 5cm',
 st:'처음 연결하기',s:['전원 버튼을 2초 동안 누릅니다','휴대폰 블루투스에서 이름을 고릅니다','음악을 재생하고 소리를 맞춥니다'],
 it:'상자를 열면',i:[['구성품','스피커, 충전선, 설명서'],['색상','핑크 민트, 투명'],['무게','약 210g'],['KC 인증번호','인증번호를 적어 주세요']],
 q:[['휴대폰 두 대에 연결되나요?','한 번에 한 대만 연결됩니다.'],['물에 닿아도 되나요?','방수 제품이 아닙니다. 물기가 없는 곳에서 써 주세요.'],['고장 나면 어떻게 하나요?','구매처로 연락 주시면 점검 방법을 안내해 드립니다.']],
 r:'기계를 장난감처럼',rd:'서랍에 넣어 두는 기계 대신, 꺼내 놓고 싶은 물건을 만들고 싶었습니다.'},
edu:{n:'교육 · 강의',d:'soft',cl:1,ph:['edu1','edu2','edu3','edu4'],nt:'svc',sec:{points:'수업의 장점',steps:'수업 순서',story:'강사 이야기',review:'실제 수강 후기',info:'신청 전 확인',ship:'신청 · 환불'},sh:'신청 · 환불 안내',
 ship:'결제하시면 수업 날짜와 장소를 문자로 보내 드립니다.\n수업 시작 전에 취소하시면 전액 돌려드립니다.\n시작한 뒤에는 남은 횟수를 기준으로 계산해 돌려드립니다.',event:'친구와 함께 신청하면 10% 할인\n이번 달 신청하신 분까지',
 name:'처음 배우는 꽃꽂이 4주 과정',hook:'꽃 이름을 몰라도\n괜찮은 첫 수업',brand:'소소한 교실',price:'160,000원',sub:'가위 잡는 법부터 시작해 네 번째 시간에는 혼자 꽃병을 완성합니다.',
 hooks:['퇴근하고 두 시간\n나를 위한 수업','처음이어도\n끝까지 완성합니다','보기만 하던 것을\n직접 해 보세요'],
 ct:'이런 분을 기다려요',c:['한 번도 배워 본 적 없는 분','퇴근 뒤에 새로운 취미를 찾는 분','혼자 영상만 보다가 막힌 분'],
 pt:'이 수업이 다른 점',p:[['한 반에 여섯 명까지','인원이 적어 한 분씩 손 모양까지 봐 드립니다.'],['재료는 모두 준비','꽃과 가위, 앞치마를 준비해 두었습니다. 몸만 오시면 됩니다.'],['집에서 복습','수업이 끝나면 그날 배운 내용을 영상으로 다시 볼 수 있습니다.']],
 mt:'수업을 미리 알려 드려요',m:[['난이도','처음이에요','해 봤어요',1],['실습 비중','설명 위주','실습 위주',5],['숙제','없어요','많아요',2]],
 tt:'4주 동안 배우는 것',t:'주차 | 배우는 내용 | 완성 작품\n1주 | 가위 쓰는 법, 꽃 다듬기 | 작은 꽃병\n2주 | 색 고르기 | 둥근 꽃병\n3주 | 묶는 법 | 손에 드는 꽃다발\n4주 | 혼자 구성하기 | 테이블 꽃장식',
 st:'수업은 이렇게 진행돼요',s:['그날 쓸 꽃의 이름과 특징을 함께 알아봅니다','강사가 먼저 만드는 모습을 보여 드립니다','직접 만들고 한 분씩 봐 드립니다','완성한 꽃은 포장해서 가져가십니다'],
 it:'신청 전 확인하세요',i:[['기간','4주, 매주 화요일 저녁 7시'],['시간','한 번에 2시간'],['장소','신청하신 분께 자세한 위치 안내'],['포함','꽃과 재료, 도구 대여, 복습 영상']],
 q:[['한 번 빠지면 어떻게 하나요?','수업 전날까지 알려 주시면 다른 요일 반에서 들으실 수 있습니다.'],['준비물이 있나요?','없습니다. 앞치마도 준비되어 있습니다.'],['수료증을 주나요?','이 과정은 취미반이라 수료증은 드리지 않습니다.']],
 r:'배우는 시간이 쉬는 시간이 되도록',rd:'잘하는 사람을 뽑는 자리가 아닙니다. 처음 온 분이 가장 편하게 질문할 수 있는 교실을 만들고 있습니다.'},
con:{n:'컨설팅 · 서비스',d:'info',cl:1,ph:['con1','con2','con3','con4'],nt:'svc',sec:{points:'서비스의 장점',steps:'진행 순서',story:'회사 이야기',review:'실제 고객 후기',info:'신청 전 확인',ship:'신청 · 환불'},sh:'신청 · 환불 안내',
 ship:'결제하시면 하루 안에 연락드려 일정을 정합니다. 주말과 공휴일은 다음 영업일에 연락드립니다.\n상담을 시작하기 전에 취소하시면 전액 돌려드립니다.\n시작한 뒤에는 진행한 단계를 빼고 돌려드립니다.',event:'첫 상담 30분 무료\n이번 달 신청하신 분까지',
 name:'작은 가게 운영 진단 컨설팅',hook:'무엇부터 고칠지\n순서를 정해 드립니다',brand:'한걸음 컨설팅',price:'330,000원',sub:'매출과 비용, 손님 흐름을 함께 보고 바로 할 일 세 가지를 정리해 드립니다.',
 hooks:['혼자 고민하던 일\n같이 풀어 봅시다','막연한 고민을\n할 일 목록으로','듣고 끝나는 상담이\n아닙니다'],
 ct:'이런 고민이 있다면',c:['손님은 오는데 남는 것이 없는 사장님','무엇부터 바꿔야 할지 모르겠는 분','광고비를 써도 달라지지 않는 가게'],
 pt:'이렇게 도와드립니다',p:[['자료부터 봅니다','보내 주신 매출과 비용 자료를 상담 전에 먼저 살펴봅니다.'],['할 일을 세 가지로','어려운 보고서 대신 이번 달에 할 일 세 가지를 순서대로 적어 드립니다.'],['한 달 뒤 다시 확인','실행하면서 막힌 부분을 한 번 더 상담해 드립니다.']],
 mt:'상담 방식을 알려 드려요',m:[['준비할 자료','거의 없어요','많아요',2],['진행 방식','온라인','직접 방문',3],['진행 기간','짧아요','길어요',2]],
 tt:'상담 종류',t:'구분 | 기본 진단 | 집중 진단\n상담 | 1회, 90분 | 3회, 각 90분\n자료 분석 | 최근 3개월 | 최근 12개월\n결과물 | 할 일 정리 1장 | 실행 계획서\n한 달 뒤 점검 | 1회 | 2회',
 st:'신청부터 결과까지',s:['신청서에 지금 고민을 적어 주세요','담당자가 연락드려 일정과 자료를 정합니다','90분 동안 함께 살펴보고 상담합니다','사흘 안에 정리한 결과를 보내 드립니다'],
 it:'신청 전 확인하세요',i:[['진행 방법','화상 또는 방문'],['걸리는 기간','신청 후 약 2주'],['받는 자료','할 일 정리 문서'],['준비물','최근 3개월 매출과 비용 자료']],
 q:[['매출이 꼭 오르나요?','결과를 약속드리지는 않습니다. 지금 상황에서 먼저 할 일을 정리해 드립니다.'],['보낸 자료는 안전한가요?','상담에만 쓰고, 끝난 뒤 요청하시면 지웁니다.'],['지방도 가능한가요?','화상으로 어디서나 가능합니다. 방문은 지역에 따라 출장비가 있습니다.']],
 r:'답을 드리기보다 순서를 찾아 드립니다',rd:'사장님은 이미 가게를 가장 잘 아는 분입니다. 저희는 밖에서 본 눈으로 무엇을 먼저 할지 함께 정합니다.'},
etc:{n:'식물 · 그 외 상품',d:'info',cl:2,ph:['plant','room'],nt:'etc',
 name:'테이블야자 중형 화분',hook:'물 한 컵이면\n충분한 초록',brand:'숲',price:'35,000원',sub:'빛이 적은 방에서도 잘 자라는 식물입니다.',
 hooks:['처음이어도\n괜찮습니다','놓는 순간\n달라지는 공간','매일 보고 싶은\n한 가지'],
 ct:'이런 분께 권해요',c:['식물을 처음 키우는 분','햇빛이 적은 집에 사는 분','개업 선물을 찾는 분'],
 pt:'고른 이유가 있습니다',p:[['그늘에서도 괜찮아요','밝은 실내라면 창가가 아니어도 됩니다.'],['물은 가끔만','겉흙이 마르면 한 번에 듬뿍 주세요.'],['화분까지 한 번에','토분에 심어 바로 놓을 수 있게 보냅니다.']],
 mt:'키우기 전에',m:[['키우기 난이도','쉬워요','어려워요',1],['필요한 빛','적어요','많아요',2],['물 주기','가끔','자주',2]],
 tt:'크기 고르기',t:'구분 | 높이 | 어울리는 곳\n소형 | 30cm 안팎 | 책상\n중형 | 60cm 안팎 | 거실, 침실\n대형 | 100cm 안팎 | 매장 입구',
 st:'받은 날 이렇게',s:['상자를 열어 하루 그늘에 둡니다','겉흙이 말랐으면 물을 듬뿍 줍니다','바람이 통하는 자리에 놓습니다'],
 it:'상품 정보',i:[['크기','높이 약 60cm'],['화분','토분 지름 18cm'],['구성','식물, 화분, 관리 카드'],['배송','흔들림 방지 포장']],
 q:[['잎이 상해서 도착하면요?','받으신 날 사진을 보내 주시면 확인하고 안내해 드립니다.'],['반려동물이 있어도 되나요?','잎을 씹지 않도록 닿지 않는 곳에 놓아 주세요.'],['겨울에도 보내 주시나요?','아주 추운 날에는 발송을 미루고 연락드립니다.']],
 r:'오래 함께할 것만 고릅니다',rd:'잘 팔리는 것보다 오래 곁에 둘 수 있는 것을 고릅니다. 보내기 전에 잎 하나까지 살펴봅니다.'}
};
/* 상품정보제공 고시(공정거래위원회고시 제2022-15호) 품목별 항목 */
const M_='제조자 (수입품은 수입자도)',Q_='품질보증기준',A_='A/S 책임자와 전화번호',T_='소비자 상담 전화번호',O_='제조국';
const NOTE={
food:['가공식품',['제품명','식품의 유형','생산자와 소재지 (수입품은 수입자, 제조국)','제조연월일, 소비기한 또는 품질유지기한','용량(중량)과 수량','원재료명(원산지 포함)과 함량','영양성분 (표시 대상만)','유전자변형식품 표시 (해당할 때)','소비자 안전을 위한 주의사항','수입신고 문구 (수입식품만)',T_]],
fresh:['농수축산물',['품목 또는 명칭','용량(중량), 수량, 크기','생산자 (수입품은 수입자도)','원산지','제조연월일, 소비기한 또는 품질유지기한','세부 품목군별 표시사항 (등급, 이력 등)','상품 구성','보관방법 또는 취급방법','소비자 안전을 위한 주의사항',T_]],
cloth:['의류',['제품 소재 (혼용률 %)','색상','치수',M_,O_,'세탁방법과 취급 시 주의사항','제조연월',Q_,A_]],
bag:['가방',['종류','소재','색상','크기',M_,O_,'취급 시 주의사항',Q_,A_]],
shoe:['구두 / 신발',['제품 주소재 (운동화는 겉감, 안감 구분)','색상','치수 (발길이 mm, 굽높이 cm)',M_,O_,'취급 시 주의사항',Q_,A_]],
acc:['패션잡화',['종류','소재','치수',M_,O_,'취급 시 주의사항',Q_,A_]],
jewel:['귀금속 / 보석 / 시계',['소재, 순도, 밴드재질(시계)','중량',M_,'제조국 (원산지와 가공지가 다르면 함께)','치수','착용 시 주의사항','주요 사양 (등급, 시계는 기능과 방수)','보증서 제공 여부',Q_,A_]],
beauty:['화장품',['내용물의 용량 또는 중량','제품 주요 사양 (피부타입, 색상 등)','사용기한 또는 개봉 후 사용기간','사용방법','화장품제조업자, 책임판매업자',O_,'화장품법에 따른 모든 성분','기능성 화장품 심사 문구 (해당할 때)','사용할 때의 주의사항',Q_,T_]],
kids:['어린이제품',['품명과 모델명','KC 인증정보 (대상 제품만)','크기, 중량','색상','재질 (섬유는 혼용률)','사용연령 또는 권장사용연령','크기와 체중의 한계 (해당할 때)','동일모델의 출시년월',M_,O_,'취급방법, 주의사항, 안전표시',Q_,A_]],
furn:['가구',['품명','KC 인증정보 (대상 제품만)','색상','구성품','주요 소재',M_,O_,'크기','재공급(리퍼브) 사유와 하자 부위 (해당할 때)','배송과 설치비용',Q_,A_]],
bed:['침구류 / 커튼',['제품 소재 (혼용률 %, 충전재)','색상','치수','제품 구성',M_,O_,'세탁방법과 취급 시 주의사항',Q_,A_]],
kitchen:['주방용품',['품명과 모델명','재질','구성품','크기','동일모델의 출시년월',M_,O_,'수입신고 문구 (수입 기구, 용기만)',Q_,A_]],
sport:['스포츠용품',['품명과 모델명','KC 인증정보 (대상 제품만)','크기, 중량','색상','재질','제품 구성','동일모델의 출시년월',M_,O_,'상품별 세부 사양',Q_,A_]],
elec:['소형전자',['품명과 모델명','KC 인증정보 (대상 제품만)','정격전압, 소비전력','동일모델의 출시년월',M_,O_,'크기, 무게','주요 사양',Q_,A_]],
chem:['생활화학제품 (향초, 방향제, 세제)',['품목과 제품명','용도와 제형','제조연월과 유통기한','중량, 용량, 매수, 크기','효과와 효능 (승인 대상만)','수입자(수입품), 제조국, 제조사','어린이보호포장 대상 여부','사용된 화학물질 명칭','사용상 주의사항','안전기준 신고번호 또는 승인번호',T_]],
svc:['교육 · 상담 등 서비스 (기타 용역)',['서비스 제공 사업자','법에 의한 인증, 허가 사항 (있을 때)','이용조건 (기간, 장소, 추가비용 등)','취소, 중도해약, 해지 조건과 환불기준','취소와 환불방법',T_]],
digi:['인터넷 강의 / 디지털 콘텐츠',['제작자 또는 공급자','이용조건, 이용기간','상품 제공 방식 (다운로드, 실시간 재생 등)','최소 시스템 사양, 필수 소프트웨어','청약철회 또는 계약 해제, 해지에 따른 효과',T_]],
etc:['기타 재화',['품명과 모델명','법에 의한 인증, 허가 사항 (있을 때)','제조국 또는 원산지',M_,'A/S 책임자 또는 상담 전화번호']]
};
const PH={"amp1": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/amp1.jpg", "amp2": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/amp2.jpg", "amp3": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/amp3.jpg", "bag1": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/bag1.jpg", "bag2": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/bag2.jpg", "bag3": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/bag3.jpg", "can1": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/can1.jpg", "can2": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/can2.jpg", "can3": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/can3.jpg", "cof1": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/cof1.jpg", "cof2": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/cof2.jpg", "cof3": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/cof3.jpg", "con1": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/con1.jpg", "con2": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/con2.jpg", "con3": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/con3.jpg", "con4": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/con4.jpg", "edu1": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/edu1.jpg", "edu2": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/edu2.jpg", "edu3": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/edu3.jpg", "edu4": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/edu4.jpg", "food1": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/food1.jpg", "food2": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/food2.jpg", "food3": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/food3.jpg", "fox1": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/fox1.jpg", "fox2": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/fox2.jpg", "fox3": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/fox3.jpg", "lua": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/lua.jpg", "neck": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/neck.jpg", "pet1": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/pet1.jpg", "pet3": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/pet3.jpg", "plant": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/plant.jpg", "ring1": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/ring1.jpg", "room": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/room.jpg", "sf1": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/sf1.jpg", "sf2": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/sf2.jpg", "sf3": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/sf3.jpg", "sh1": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/sh1.jpg", "sh3": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/sh3.jpg", "soban": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/soban.jpg", "spk": "https://vitamin0282-creator.github.io/adk-common/detail-maker/img/spk.jpg"};
/* ───────── 상태 ───────── */
const $=i=>document.getElementById(i),KEY='dpm2',copy=o=>JSON.parse(JSON.stringify(o));
const SEC={event:'혜택 안내',check:'이런 분께',points:'상품의 장점',meter:'한눈에 보는 정도',gallery:'사진 더 보기',table:'표',steps:'사용 방법',story:'브랜드 이야기',review:'실제 구매평',faq:'자주 묻는 질문',info:'구매 전 확인',ship:'배송 · 교환',notice:'상품정보 제공 고시'};
const secN=k=>IND[S.ind].sec?.[k]||SEC[k];
const LEN={s:['짧게',['points','info','ship','notice']],m:['보통',['check','points','meter','steps','info','faq','ship','notice']],l:['전부 넣기',Object.keys(SEC)]};
const HELP={event:'할인이나 사은품이 있을 때만 적어 주세요. 비워 두면 나오지 않습니다. 첫 줄이 크게 나옵니다.',gallery:'사진을 네 장 이상 넣으면 네 번째 사진부터 여기에 나옵니다.',table:'한 줄이 표의 한 줄입니다. 칸은 | 로 나눕니다. 첫 줄은 제목 줄입니다.',review:'실제로 받은 구매평만 적어 주세요. 비워 두면 나오지 않습니다.',notice:'인터넷에서 상품을 팔 때 알려야 하는 정보입니다. 빈칸은 이미지에 나오지 않으니 빠진 것이 없는지 확인해 주세요. 해당하지 않는 칸은 "해당 없음"을 누르세요. 상품에 맞는 항목인지는 판매 전에 한 번 더 확인해 주세요.',meter:'1부터 5까지 막대를 움직여 정도를 보여 줍니다.'};
const MAXN={c:5,p:5,m:5,s:6,q:6,i:8,v:5};
const fresh=()=>({v:3,own:false,ind:'food',dsg:'bold',col:{bold:0,mag:0,info:0,soft:0,dark:0},txt:{},n:{},nt:{},price:true,ord:Object.keys(SEC),on:Object.fromEntries(Object.keys(SEC).map(k=>[k,LEN.l[1].includes(k)]))});
let S=fresh();const mine=Array(6).fill(null),smp={},open=new Set(['points']);
const SHIP='평일 오후 2시 전에 주문하시면 당일 출발합니다.\n받으신 날부터 7일 안에 교환 · 반품을 신청하실 수 있습니다.\n단순 변심으로 인한 반품 비용은 구매하신 분이 부담합니다.',EVENT='첫 구매 10% 할인\n이번 주 일요일까지';
const COMMON=['name','hook','brand','price','sub','ship','event'];
const TITLE={check:'ct',points:'pt',meter:'mt',table:'tt',steps:'st',info:'it'};
const slot=k=>(COMMON.includes(k)||k.startsWith('N:')?'':S.ind+':')+k;
const LI=/^([cpmsqi])(\d+)([a-z]?)$/,AT={t:0,d:1,q:0,a:1,l:0,x:1,n:0,b:1,e:2,v:3};
function def(k){const I=IND[S.ind];if(k=='ship')return I.ship||SHIP;if(k=='event')return I.event||EVENT;if(k.startsWith('N:'))return/^(품명|제품명|품목)/.test(k.slice(2))?val('name'):'';if(/^v\d/.test(k))return'';
 const m=k.match(LI);if(!m)return I[k]??'';const v=I[m[1]][m[2]];if(v==null)return m[3]=='v'?3:'';return typeof v=='string'?v:v[AT[m[3]]]}
const has=k=>slot(k)in S.txt;
/* '내가 쓴 것만' 보기: 손대지 않은 예시는 빈칸으로 봅니다. 제목과 항목 이름처럼 누구나 그대로 쓸 말은 남깁니다 */
const base=k=>Object.values(TITLE).includes(k)||/^i\d+l$/.test(k)||/^m\d+v$/.test(k)||k.startsWith('N:')||(/^m\d+[nbe]$/.test(k)&&(has(k.slice(0,-1)+'v')||has(k.slice(0,-1)+'n')))||(/^q\d+q$/.test(k)&&String(S.txt[slot(k.slice(0,-1)+'a')]||'').trim()!=='');
const val=k=>S.txt[slot(k)]??(S.own&&!base(k)?'':def(k));
const cnt=L=>S.n[S.ind+':'+L]??(L=='v'?2:IND[S.ind][L].length);
const idx=L=>[...Array(cnt(L)).keys()];
const ntype=()=>NOTE[S.nt[S.ind]]?S.nt[S.ind]:IND[S.ind].nt;
/* 구획마다 어떤 칸을 쓰는지 */
const FK={event:()=>['event'],check:()=>idx('c').map(i=>'c'+i),points:()=>idx('p').flatMap(i=>[`p${i}t`,`p${i}d`]),meter:()=>idx('m').flatMap(i=>['n','b','e','v'].map(x=>`m${i}${x}`)),gallery:()=>[],table:()=>['t'],steps:()=>idx('s').map(i=>'s'+i),story:()=>['r','rd'],review:()=>[],faq:()=>idx('q').flatMap(i=>[`q${i}q`,`q${i}a`]),info:()=>idx('i').map(i=>`i${i}x`),ship:()=>['ship'],notice:()=>[]};
const isEx=k=>!has(k)&&!(S.own&&base(k))&&String(def(k)).trim()!=='';
const exOf=s=>FK[s]().filter(isEx).length;
const emptyN=()=>NOTE[ntype()][1].filter(l=>!String(val('N:'+l)).trim()).length;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const DSG={
bold:{n:'큼직한 장터',s:'큰 글씨와 진한 색. 식품, 행사 상품',c:[['#d8261c','#ffe8c7'],['#f06a00','#fff0d9'],['#0b7a3e','#e6f5d3'],['#0b4fd6','#dfecff'],['#171717','#ffe14a']]},
mag:{n:'조용한 잡지',s:'큰 사진과 여백. 패션, 리빙',c:[['#26231f','#f1f0ed'],['#5c2a47','#f5eef2'],['#37472f','#eef1e9'],['#87402c','#f6efeb'],['#24324f','#edf0f6']]},
info:{n:'또렷한 설명',s:'칸으로 정리한 정보. 뷰티, 가구',c:[['#ee5a43','#ffeeea'],['#1463f5','#e8f1ff'],['#0b8a58','#e6f6ee'],['#6846dc','#f0ecff'],['#242424','#f1f1f1']]},
soft:{n:'포근한 둥근형',s:'둥근 글씨와 사진. 유아, 반려동물',c:[['#f0643c','#fff0e2'],['#23866a','#e3f5ec'],['#e0567f','#ffecf1'],['#3a77c9','#e6f2ff'],['#8a5a34','#f8efe2']]},
dark:{n:'어두운 고급형',s:'검은 배경과 빛. 주얼리, 전자제품',c:[['#dcb66d','#14120f'],['#cdd6dd','#101316'],['#86dfc6','#0c1514'],['#eba3b0','#181012'],['#f4efe4','#171717']]}
};
/* ───────── 그리기 도구 ───────── */
const W=860,F={sans:'"Pretendard Variable",Pretendard,"Apple SD Gothic Neo","Malgun Gothic",sans-serif',serif:'"Gowun Batang","Nanum Myeongjo",Batang,serif',black:'"Black Han Sans","Pretendard Variable",Pretendard,sans-serif',jua:'"Jua","Pretendard Variable",Pretendard,sans-serif'};
function kit(ctx){
 const fnt=(o)=>{ctx.font=`${o.w||400} ${o.s}px ${F[o.f||'sans']}`;try{ctx.letterSpacing=(o.ls??-.02)*o.s+'px'}catch(e){}};
 const lines=(t,o)=>{fnt(o);if(!String(t??'').trim())return[];const max=o.max||W,out=[];
  for(const raw of String(t).split('\n')){let l='';for(const w of raw.split(/\s+/)){const n=l?l+' '+w:w;if(ctx.measureText(n).width<=max){l=n;continue}
    if(l)out.push(l);l='';let c='';for(const ch of w){if(c&&ctx.measureText(c+ch).width>max){out.push(c);c=ch}else c+=ch}l=c}out.push(l)}return out};
 const h=(t,o)=>lines(t,o).length*o.s*(o.lh||1.5);
 const text=(t,x,y,o)=>{const L=lines(t,o),lh=o.s*(o.lh||1.5);ctx.fillStyle=o.c||'#111';ctx.textAlign=o.a||'left';ctx.textBaseline='middle';L.forEach((l,i)=>ctx.fillText(l,x,y+lh*(i+.5)));return y+L.length*lh};
 const box=(x,y,w,hh,r,c)=>{ctx.beginPath();r?ctx.roundRect(x,y,w,hh,r):ctx.rect(x,y,w,hh);if(c){ctx.fillStyle=c;ctx.fill()}};
 const img=(p,x,y,w,hh,r=0,z=1)=>{ctx.save();box(x,y,w,hh,r,'#dfe0dc');ctx.clip();if(!p)text('상품 사진 자리',x+w/2,y+hh/2-20,{s:Math.min(30,w/9),w:700,c:'#8b8d86',a:'center'});if(p){const k=Math.max(w/p.width,hh/p.height)*(p.z||1)*z,iw=p.width*k,ih=p.height*k;ctx.drawImage(p.el,x+(w-iw)*(p.cx??.5),y+(hh-ih)*(p.cy??.5),iw,ih)}ctx.restore()};
 const line=(x,y,w,c,t=2)=>box(x,y,w,t,0,c);
 const tick=(x,y,s,c,t)=>{ctx.beginPath();ctx.moveTo(x-s*.5,y);ctx.lineTo(x-s*.12,y+s*.38);ctx.lineTo(x+s*.55,y-s*.4);ctx.lineWidth=t;ctx.lineCap=ctx.lineJoin='round';ctx.strokeStyle=c;ctx.stroke()};
 return{ctx,lines,h,text,box,img,line,fnt,tick}}
const lum=c=>{const n=parseInt(c.slice(1),16);return(.299*(n>>16)+.587*(n>>8&255)+.114*(n&255))/255};
const on=c=>lum(c)>.62?'#111111':'#ffffff';
const mix=(a,b,t)=>{const p=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)),x=p(a),y=p(b);return'#'+x.map((v,i)=>Math.round(v+(y[i]-v)*t).toString(16).padStart(2,'0')).join('')};
/* ───────── 디자인 5종. 구획마다 {bg, d(k)=>높이}. bg 가 없으면 앞 구획과 번갈아 칠합니다 ───────── */
const DRAW={
bold(D,P,A,B){const w=on(A),bl={f:'black',ls:-.01};return{
 hero:[{bg:A,d(k){let y=k.text(D.brand,W/2,64,{s:34,w:800,c:w,a:'center'})+18;y=k.text(D.hook,W/2,y,{...bl,s:118,lh:1.12,c:w,a:'center',max:790})+44;
  k.img(P[0],0,y,W,820);const py=y+820;
  if(D.price){k.ctx.save();k.ctx.translate(704,y+158);k.ctx.rotate(.12);k.ctx.fillStyle=B;k.ctx.beginPath();for(let i=0;i<32;i++){const r=i%2?112:130,a=i*Math.PI/16;k.ctx.lineTo(Math.cos(a)*r,Math.sin(a)*r)}k.ctx.fill();const q={...bl,s:52,c:on(B)=='#111111'?A:'#fff',a:'center'};k.fnt(q);const mw=k.ctx.measureText(D.price).width;if(mw>196)q.s=Math.floor(52*196/mw);k.text(D.price,0,-q.s*.75,q);k.ctx.restore()}
  return py}},
 {bg:B,d(k){let y=k.text(D.name,W/2,84,{...bl,s:66,lh:1.2,a:'center',max:760})+22;return k.text(D.sub,W/2,y,{s:35,w:600,c:'#333',a:'center',max:680,lh:1.55})+88}}],
 points:[{bg:A,d(k){return k.text(D.pt,W/2,66,{...bl,s:74,lh:1.2,c:w,a:'center',max:780})+60}},
 ...D.points.map((p,i)=>({bg:i%2?B:'#ffffff',d(k){const t={...bl,s:64,lh:1.18,max:690},b={s:34,w:500,max:690,lh:1.6,c:'#2b2b2b'};
   let y=70;k.box(56,y,92,92,46,A);k.text(String(i+1),102,y+13,{...bl,s:54,lh:1.2,c:w,a:'center'});y=k.text(p[0],56,y+116,t)+14;y=k.text(p[1],56,y,b)+46;
   if(i<Math.max(P.length,3)&&P.length){k.img(P[(i+1)%P.length],56,y,748,i==1?520:600,34,P.length<=i+1?1.5+.3*i:1);y+=i==1?520:600}return y+(i<3?76:30)}}))],
 steps:{bg:A,d(k){let y=k.text(D.st,W/2,80,{...bl,s:70,lh:1.2,c:w,a:'center',max:780})+48;D.steps.forEach((s,i)=>{const o={s:36,w:700,max:560,lh:1.45,c:'#151515'},h=Math.max(132,k.h(s,o)+60);k.box(48,y,764,h,28,'#fff');k.text(String(i+1),118,y+h/2-54,{...bl,s:90,lh:1.2,c:A,a:'center'});k.text(s,196,y+(h-k.h(s,o))/2,o);y+=h+18});return y+70}},
 info:{bg:B,d(k){let y=k.text(D.it,W/2,84,{...bl,s:64,lh:1.2,a:'center',max:780})+44;for(const[a,b]of D.info){const o={s:33,w:600,max:470,lh:1.5,c:'#151515'},l={s:33,w:800,max:200},h=Math.max(k.h(b,o),k.h(a,l))+48;k.box(48,y,230,h,0,A);k.box(278,y,534,h,0,'#fff');k.text(a,163,y+(h-k.h(a,l))/2,{...l,c:w,a:'center'});k.text(b,310,y+(h-k.h(b,o))/2,o);y+=h+8}return y+84}},
 ship:{bg:'#1a1a1a',d(k){let y=k.text(D.sh,56,64,{...bl,s:46,c:'#fff'})+14;return k.text(D.ship,56,y,{s:30,w:500,c:'#d8d8d8',max:748,lh:1.65})+68}}}},
mag(D,P,A,B){const se={f:'serif',ls:-.03};return{
 hero:[{bg:'#ffffff',d(k){k.img(P[0],0,0,W,1060);let y=k.text(D.brand,60,1120,{...se,s:30,w:700,c:A});y=k.text(D.hook,60,y+22,{...se,s:78,w:700,lh:1.32,c:A,max:740})+40;y=k.text(D.sub,60,y,{...se,s:33,c:'#444',max:560,lh:1.8});return y+120}},
 {bg:B,d(k){const y=k.text(D.name,W/2,110,{...se,s:50,w:700,c:A,a:'center',max:700,lh:1.4});const z=D.price?k.text(D.price,W/2,y+12,{...se,s:34,c:'#555',a:'center'}):y;return z+110}}],
 points:[{bg:'#ffffff',d(k){return k.text(D.pt,W/2,130,{...se,s:46,w:700,c:A,a:'center',max:700})+40}},
 ...D.points.map((p,i)=>({bg:'#ffffff',d(k){const p2=P[(i+1)%P.length],z=P.length<=i+1?1.6+.3*i:1,t={...se,s:46,w:700,c:A,lh:1.4},b={...se,s:31,c:'#4a4a4a',lh:1.85};
   if(i==0){k.img(p2,240,40,620,720,0,z);let y=k.text(p[0],60,810,{...t,max:740})+16;return k.text(p[1],60,y,{...b,max:600})+100}
   if(i==1){k.img(p2,0,20,620,640,0,z);let y=k.text(p[0],240,710,{...t,max:560})+16;return k.text(p[1],240,y,{...b,max:560})+100}
   k.line(W/2-1,20,2,A,90);let y=k.text(p[0],W/2,150,{...t,a:'center',max:700})+16;return k.text(p[1],W/2,y,{...b,a:'center',max:600})+(i<D.points.length-1?50:130)}}))],
 steps:{bg:A,d(k){const w=on(A);let y=k.text(D.st,W/2,120,{...se,s:46,w:700,c:w,a:'center',max:700})+56;D.steps.forEach((s,i)=>{y=k.text(s,W/2,y,{...se,s:34,c:w,a:'center',max:600,lh:1.7})+26;if(i<D.steps.length-1){k.line(W/2-1,y,2,w,44);y+=70}});return y+96}}}},
info(D,P,A,B){const w=on(A);return{
 hero:[{bg:B,d(k){let y=k.text(D.brand,60,76,{s:32,w:800,c:A})+10;y=k.text(D.hook,60,y,{s:82,w:800,lh:1.22,ls:-.05,max:740})+24;y=k.text(D.sub,60,y,{s:33,w:500,c:'#4a4a4a',max:680,lh:1.6})+44;k.img(P[0],40,y,780,800,44);
   if(!D.name.trim()&&!D.price)return y+880;let nm=640;if(D.price){k.fnt({s:38,w:800});nm=708-36-28-20-48-k.ctx.measureText(D.price).width}const my=y+800-70,o={s:40,w:800,ls:-.04,max:Math.max(260,nm),lh:1.35},h=k.h(D.name,o)+64;k.box(76,my,708,h,32,'#fff');k.text(D.name,112,my+32,o);if(D.price){k.fnt({s:38,w:800});const pw=k.ctx.measureText(D.price).width+48;k.box(784-28-pw,my+h/2-36,pw,72,36,A);k.text(D.price,784-28-pw/2,my+h/2-28,{s:38,w:800,c:w,a:'center'})}return my+h+80}}],
 points:[{bg:'#ffffff',d(k){let y=k.text(D.pt,60,96,{s:60,w:800,ls:-.045,lh:1.25,max:740})+44;D.points.forEach((p,i)=>{const t={s:42,w:800,ls:-.04,max:430,lh:1.3},b={s:29,w:500,max:430,lh:1.6,c:'#4a4a4a'},h=Math.max(300,k.h(p[0],t)+k.h(p[1],b)+92);k.box(40,y,780,h,36,B);k.img(P[i%P.length],60,y+20,260,h-40,24,P.length<2?1+.5*i:(i==0?1.35:i>=P.length?1.6:1));const ty=y+(h-k.h(p[0],t)-k.h(p[1],b)-12)/2;k.text(p[1],354,k.text(p[0],354,ty,t)+12,b);y+=h+20});
   if(P.length==2||P.length==3){k.img(P[P.length-1],40,y+20,780,560,44);y+=600}return y+76}}],
 steps:{bg:A,d(k){let y=k.text(D.st,60,96,{s:60,w:800,ls:-.045,c:w,lh:1.25,max:740})+48;D.steps.forEach((s,i)=>{const o={s:35,w:600,c:w,max:620,lh:1.5},h=Math.max(76,k.h(s,o));if(i<D.steps.length-1)k.box(94,y+60,8,h+44,0,w);k.box(60,y,76,76,38,w);k.text(String(i+1),98,y+9,{s:38,w:800,c:A,a:'center'});k.text(s,172,y+(h>76?0:(76-k.h(s,o))/2),o);y+=h+44});return y+56}},
 info:{bg:B,d(k){let y=k.text(D.it,60,96,{s:60,w:800,ls:-.045,lh:1.25,max:740})+44;for(let i=0;i<D.info.length;i+=2){const r=D.info.slice(i,i+2),wd=r.length>1?382:780,o={s:32,w:700,max:wd-76,lh:1.45,ls:-.03},h=Math.max(...r.map(x=>k.h(x[1],o)))+124;r.forEach((x,j)=>{const X=40+j*398;k.box(X,y,wd,h,30,'#fff');k.text(x[0],X+38,y+34,{s:27,w:800,c:A});k.text(x[1],X+38,y+84,o)});y+=h+16}return y+80}}}},
soft(D,P,A,B){const j={f:'jua',ls:-.01},w=on(A);return{
 hero:[{bg:B,d(k){let y=k.text(D.brand,W/2,70,{...j,s:34,c:A,a:'center'})+12;y=k.text(D.hook,W/2,y,{...j,s:92,lh:1.2,c:'#2c2521',a:'center',max:760})+40;k.img(P[0],50,y,760,760,380);y+=760;
   if(D.price){const q={...j,s:44,c:w,a:'center'};k.fnt(q);const pw=Math.max(200,k.ctx.measureText(D.price).width+70);k.box(W/2-pw/2,y-52,pw,96,48,A);k.text(D.price,W/2,y-37,q)}
   y+=130;for(let i=0;i<10;i++)k.box(i*86,y-43,86,90,43,'#ffffff');return y}},
 {bg:'#ffffff',d(k){let y=k.text(D.name,W/2,50,{...j,s:58,lh:1.25,c:'#2c2521',a:'center',max:740})+16;return k.text(D.sub,W/2,y,{s:33,w:500,c:'#5d534d',a:'center',max:620,lh:1.65})+90}}],
 points:[{bg:B,d(k){let y=k.text(D.pt,W/2,96,{...j,s:62,c:A,a:'center',max:760,lh:1.25})+50;
   D.points.forEach((p,i)=>{const t={...j,s:46,c:'#2c2521',max:i<3?620:660,lh:1.3,a:'center'},b={s:31,w:500,c:'#5d534d',max:600,lh:1.65,a:'center'},th=k.h(p[0],t)+k.h(p[1],b)+100;
    if(i<3){k.img(P[(i+1)%P.length],50,y,760,560,i%2?280:70,P.length<=i+1?1.4+.3*i:1);y+=500}
    k.box(90,y,680,th,50,'#ffffff');k.text(p[1],W/2,k.text(p[0],W/2,y+42,t)+10,b);y+=th+(i<2&&i<D.points.length-1?64:28)});return y+70}}],
 steps:{bg:A,d(k){let y=k.text(D.st,W/2,90,{...j,s:60,c:w,a:'center',max:760,lh:1.25})+50;D.steps.forEach((s,i)=>{const o={s:34,w:700,c:'#2c2521',max:480,lh:1.5},h=Math.max(130,k.h(s,o)+56),X=i%2?150:50;k.box(X,y,660,h,65,'#ffffff');k.box(X+22,y+h/2-43,86,86,43,B);k.text(String(i+1),X+65,y+h/2-36,{...j,s:48,c:A,a:'center'});k.text(s,X+134,y+(h-k.h(s,o))/2,o);y+=h+22});return y+72}}}},
dark(D,P,A,B){const l={w:300,ls:-.04},g='#c4bfb5';return{
 hero:[{bg:B,d(k){const H=1240;k.img(P[0],0,0,W,H);const x=k.ctx,G=(y0,y1,a,b)=>{const q=x.createLinearGradient(0,y0,0,y1);q.addColorStop(0,B+a);q.addColorStop(1,B+b);x.fillStyle=q;x.fillRect(0,Math.min(y0,y1),W,Math.abs(y1-y0)+1)};
   const o={...l,s:86,lh:1.24,c:'#fbf7ee',max:740},s={s:33,w:400,c:'#ded8cc',max:620,lh:1.65},h=k.h(D.hook,o)+k.h(D.sub,s)+30;G(0,220,'cc','00');G(H-h-420,H-h*.55,'00','f2');x.fillStyle=B+'f2';x.fillRect(0,H-h*.55,W,h*.55+2);
   k.text(D.brand,W/2,56,{s:30,w:600,ls:.12,c:A,a:'center'});let y=k.text(D.hook,60,H-h-50,o)+30;k.text(D.sub,60,y,s);return H}},
 {bg:B,d(k){k.line(60,40,740,A,1.5);const o={s:42,w:600,c:'#fbf7ee',max:D.price?480:740,lh:1.35},y=k.text(D.name,60,84,o);if(D.price)k.text(D.price,800,84,{s:42,w:300,c:A,a:'right',lh:1.35});k.line(60,y+44,740,A,1.5);return y+100}}],
 points:[{bg:B,d(k){return k.text(D.pt,60,110,{...l,s:62,c:'#fbf7ee',max:740,lh:1.25})+50}},
 ...D.points.map((p,i)=>({bg:B,d(k){const p2=P[(i+1)%P.length],z=P.length<=i+1?1.5+.4*i:1,t={s:42,w:600,c:A,lh:1.35},b={s:31,w:400,c:g,lh:1.7};
   if(i==0){k.img(p2,0,0,W,640,0,z);return k.text(p[1],60,k.text(p[0],60,690,{...t,max:740})+12,{...b,max:640})+90}
   const h=i<3?500:0;if(!h){k.line(60,0,740,mix(B,A,.35),1.5);return k.text(p[1],60,k.text(p[0],60,36,{...t,max:740})+12,{...b,max:640})+56}
   const L=i==1,X=L?480:60,m=320,th=k.h(p[0],{...t,max:m})+k.h(p[1],{...b,max:m})+12,H=Math.max(h,th);k.img(p2,L?0:440,0,420,H,0,z);k.text(p[1],X,k.text(p[0],X,(H-th)/2,{...t,max:m})+12,{...b,max:m});return H+(i==2||i==D.points.length-1?90:40)}}))]}}
};
/* ───────── 디자인마다 글꼴과 모양만 다른 공통 구획 ───────── */
const TH={
bold:{T:{f:'black',ls:-.01,s:64,lh:1.2},a:1,r:26,X:48,card:1,bar:'block',b:{}},
mag:{T:{f:'serif',w:700,ls:-.03,s:46,lh:1.4},a:1,r:0,X:60,card:0,bar:'dot',b:{f:'serif',ls:-.03}},
info:{T:{w:800,ls:-.045,s:60,lh:1.25},a:0,r:30,X:40,card:1,bar:'pill',b:{}},
soft:{T:{f:'jua',ls:-.01,s:58,lh:1.25},a:1,r:46,X:50,card:1,bar:'pill',b:{}},
dark:{T:{w:300,ls:-.04,s:58,lh:1.25},a:0,r:0,X:60,card:0,bar:'dot',b:{}}};
function common(dsg,D,P,A,B){const t=TH[dsg],dk=dsg=='dark',X=t.X,CW=W-X*2,oa=on(A);
 const pal=bg=>{const d=lum(bg)<.4,p={d,ink:d?'#f8f4ea':'#1b1b1b',sub:d?'#c4bfb5':'#4d4d4d',ac:d&&!dk&&bg==A?oa:A,card:d?mix(bg,'#ffffff',.08):bg=='#ffffff'?B:'#ffffff'};p.rule=mix(bg,p.ac,.35);return p};
 const head=(k,s,c,y=96)=>k.text(s,t.a?W/2:X+(t.card?20:0),y,{...t.T,c:dsg=='mag'||dsg=='soft'?c.ac:c.ink,a:t.a?'center':'left',max:760})+48;
 const f=(s,o)=>({...t.b,s,w:500,lh:1.55,...o});
 return{
 event:{bg:dk?A:B==A?'#ffffff':dsg=='mag'?A:'#1b1b1b',d(k,s){const c=on(s.bg),L=D.event.split('\n'),o={...t.T,s:dsg=='mag'?40:48,c:dk||dsg=='mag'?c:B,a:'center',max:760};let y=k.text(L[0],W/2,56,o);if(L.length>1)y=k.text(L.slice(1).join('\n'),W/2,y+10,f(30,{c,a:'center',max:740}));return y+56}},
 check:{d(k,s){const c=pal(s.bg);let y=head(k,D.ct,c);D.check.forEach((x,i)=>{const o=f(35,{w:t.b.f?400:600,c:c.ink,max:CW-170}),h=k.h(x,o)+(t.card?56:60);if(t.card){k.box(X,y,CW,h,Math.min(t.r,h/2),c.card);k.box(X+30,y+h/2-29,58,58,29,c.ac);k.tick(X+59,y+h/2,26,on(c.ac),7);k.text(x,X+116,y+28,o);y+=h+16}else{k.line(X,y,CW,c.rule,1.5);k.tick(X+26,y+h/2,26,c.ac,3.5);k.text(x,X+80,y+30,o);y+=h;if(i==D.check.length-1)k.line(X,y,CW,c.rule,1.5)}});return y+90}},
 meter:{d(k,s){const c=pal(s.bg);let y=head(k,D.mt,c);const N=D.meter.length,rowH=158;if(t.card){k.box(X,y,CW,N*rowH+50,t.r,c.card);y+=34}const x0=X+(t.card?44:0),w=CW-(t.card?88:0),off=mix(t.card?c.card:s.bg,c.ink,.14);
   D.meter.forEach(([n,a,b,v])=>{v=Math.max(1,Math.min(5,+v||1));k.text(n,x0,y,f(34,{w:700,c:c.ink}));const by=y+66;
    if(t.bar=='dot'){k.line(x0,by+9,w,c.rule,3);for(let i=0;i<5;i++)k.box(x0+(w-14)*i/4,by+3.5,14,14,7,c.rule);k.box(x0+(w-14)*(v-1)/4-11,by-7,36,36,18,c.ac)}
    else if(t.bar=='block')for(let i=0;i<5;i++)k.box(x0+i*(w+8)/5,by-4,(w+8)/5-8,32,0,i<v?c.ac:off);
    else{k.box(x0,by-2,w,26,13,off);k.box(x0,by-2,w*v/5,26,13,c.ac)}
    k.text(a,x0,by+34,f(27,{c:c.sub}));k.text(b,x0+w,by+34,f(27,{c:c.sub,a:'right'}));y+=rowH});return y+(t.card?106:70)}},
 gallery:P.length>3&&{bg:dk?B:'#ffffff',d(k){const L=P.slice(3),g=t.r?16:4,x=t.r?X:0,w=W-2*x;let y=t.r?70:0,i=0;if(L.length%2){k.img(L[0],x,y,w,Math.round(w*.82),t.r);y+=Math.round(w*.82)+g;i=1}for(;i<L.length;i+=2){const s=(w-g)/2;k.img(L[i],x,y,s,s*1.15,t.r);k.img(L[i+1],x+s+g,y,s,s*1.15,t.r);y+=s*1.15+g}return y+(t.r?54:-g)}},
 table:{d(k,s){const c=pal(s.bg),R=D.table,n=Math.max(...R.map(r=>r.length));let y=head(k,D.tt,c);const fw=n>1?CW*(n==2?.38:n==3?.3:.24):CW,cw=n>1?(CW-fw)/(n-1):0,y0=y;k.ctx.save();if(t.card){let h=0;R.forEach((r,i)=>h+=rh(r,i));k.box(X,y,CW,h,Math.min(t.r,24));k.ctx.clip()}
   function rh(r,i){return Math.max(...r.map((x,j)=>k.h(x,f(30,{w:i?(j?500:700):700,max:(j?cw:fw)-28}))))+44}
   R.forEach((r,i)=>{const h=rh(r,i);if(t.card){k.box(X,y,CW,h,0,i?(i%2?c.card:mix(c.card,A,.06)):c.ac)}else k.line(X,y,CW,i<2?c.ac:c.rule,i<2?2.5:1.5);
    r.forEach((x,j)=>{const o=f(30,{w:i?(j?500:700):700,c:i?(t.card?(lum(c.card)<.4?c.ink:'#1b1b1b'):c.ink):t.card?on(c.ac):c.ac,a:'center',max:(j?cw:fw)-28});k.text(x,j?X+fw+cw*(j-.5):X+fw/2,y+(h-k.h(x,o))/2,o)});y+=h});k.ctx.restore();if(!t.card)k.line(X,y,CW,c.ac,2.5);return y+94}},
 steps:{d(k,s){const c=pal(s.bg);let y=head(k,D.st,c);D.steps.forEach((x,i)=>{const o=f(34,{c:c.ink,max:CW-120}),h=Math.max(70,k.h(x,o));k.text(String(i+1),X,y-6,{s:56,w:200,c:c.ac,lh:1.2});k.text(x,X+100,y+6,o);y+=h+48});return y+50}},
 story:{bg:dsg=='mag'?B:dk?mix(B,'#ffffff',.05):A,d(k,s){const c=pal(s.bg),q=s.bg!=A;let y=k.text(D.brand,W/2,110,f(28,{w:700,c:q?A:oa,a:'center'}))+16;y=k.text(D.r,W/2,y,{...t.T,s:dsg=='mag'?44:54,c:q?(dk?c.ink:A):oa,a:'center',max:700})+30;return k.text(D.rd,W/2,y,f(32,{c:q?c.sub:oa,a:'center',max:640,lh:1.8}))+110}},
 review:{d(k,s){const c=pal(s.bg);let y=head(k,'구매하신 분들의 이야기',c);D.review.forEach(([n,x])=>{const p=t.card?40:0,o=f(33,{c:c.ink,max:CW-p*2,lh:1.65}),h=k.h(x,o)+(n?56:0)+72;if(t.card)k.box(X,y,CW,h,t.r,c.card);else k.line(X,y,CW,c.rule,1.5);let z=k.text(x,X+p,y+36,o);if(n)k.text(n,X+p,z+10,f(27,{w:700,c:c.ac}));y+=h+(t.card?18:0)});return y+76}},
 faq:{d(k,s){const c=pal(s.bg);let y=head(k,'자주 묻는 질문',c);D.faq.forEach(([q,a])=>{const p=t.card?40:0,qo=f(35,{w:800,c:c.ac==oa&&c.d?c.ink:c.ac,max:CW-p*2,lh:1.4}),ao=f(31,{c:c.d?c.sub:'#3c3c3c',max:CW-p*2,lh:1.65}),h=k.h(q,qo)+(a?k.h(a,ao)+14:0)+76;if(t.card)k.box(X,y,CW,h,t.r,c.card);else k.line(X,y,CW,c.rule,1.5);const z=k.text(q,X+p,y+38,qo);if(a)k.text(a,X+p,z+14,ao);y+=h+(t.card?18:0)});if(!t.card)k.line(X,y,CW,c.rule,1.5);return y+84}},
 info:{d(k,s){const c=pal(s.bg);let y=head(k,D.it,c);for(const[a,b]of D.info){const l=f(31,{w:700,c:c.ac,max:220}),o=f(31,{c:c.ink,max:CW-(t.card?320:250)}),h=Math.max(k.h(a,l),k.h(b,o))+(t.card?52:54);if(t.card){k.box(X,y,CW,h,Math.min(t.r,h/2),c.card);k.text(a,X+40,y+26,l);k.text(b,X+280,y+26,o);y+=h+12}else{k.line(X,y,CW,c.rule,1.5);k.text(a,X,y+27,l);k.text(b,X+250,y+27,o);y+=h}}if(!t.card)k.line(X,y,CW,c.rule,1.5);return y+92}},
 ship:{bg:dk?B:'#ffffff',d(k,s){const c=pal(s.bg);let y=k.text(D.sh,X+(t.card?20:0),76,{...t.T,s:38,c:dsg=='info'?c.ink:A})+14;return k.text(D.ship,X+(t.card?20:0),y,f(29,{c:dk?c.sub:'#555',max:740,lh:1.75}))+80}},
 notice:{bg:dk?mix(B,'#ffffff',.05):'#ffffff',d(k,s){const c=pal(s.bg),x=40,w=780;let y=k.text('상품정보 제공 고시',x,60,{s:36,w:800,c:c.ink})+2;y=k.text(D.notice.n,x,y,{s:26,w:500,c:c.sub})+22;const ln=mix(s.bg,c.ink,.18);
   D.notice.r.forEach(([a,b])=>{const l={s:26,w:700,c:c.ink,max:270,lh:1.45},o={s:26,w:500,c:b?c.sub:c.d?'#ff9a86':'#c92f1b',max:440,lh:1.45},v=b||'내용을 적어 주세요',h=Math.max(k.h(a,l),k.h(v,o))+34;k.box(x,y,300,h,0,mix(s.bg,c.ink,.05));k.line(x,y,w,ln,1.5);k.text(a,x+16,y+17,l);k.text(v,x+324,y+17,o);y+=h});k.line(x,y,w,ln,1.5);return y+70}}
 }}

const data=()=>{const full=a=>a.filter(x=>[].concat(x).some(v=>String(v).trim())),rows=(L,ks)=>full(idx(L).map(i=>ks.map(x=>val(L+i+x))));
 return{name:val('name'),hook:val('hook'),brand:val('brand'),sub:val('sub'),price:S.price&&val('price'),event:val('event').trim(),ct:val('ct'),check:full(idx('c').map(i=>val('c'+i))),pt:val('pt'),points:rows('p',['t','d']),mt:val('mt'),meter:idx('m').map(i=>['n','b','e','v'].map(x=>val(`m${i}${x}`))).filter(x=>x[0].trim()),
 tt:val('tt'),table:val('t').split('\n').filter(x=>x.trim()).map(r=>r.split('|').map(x=>x.trim())),st:val('st'),steps:full(idx('s').map(i=>val('s'+i))),r:val('r'),rd:val('rd'),review:idx('v').map(i=>[val(`v${i}n`),val(`v${i}t`)]).filter(x=>x[1].trim()),faq:rows('q',['q','a']).filter(x=>x[0].trim()),it:val('it'),info:rows('i',['l','x']).filter(x=>x[1].trim()),ship:val('ship').trim(),sh:IND[S.ind].sh||'배송 · 교환 안내',notice:{n:NOTE[ntype()][0],r:NOTE[ntype()][1].map(l=>[l,String(val('N:'+l)).trim()]).filter(x=>x[1]),on:NOTE[ntype()][1].some(l=>String(S.txt['N:'+l]||'').trim())}}};
const HAS={event:D=>D.event,check:D=>D.check.length,points:D=>D.points.length,meter:D=>D.meter.length,gallery:(D,P)=>P.length>3,table:D=>D.table.length,steps:D=>D.steps.length,story:D=>D.r.trim()||D.rd.trim(),review:D=>D.review.length,faq:D=>D.faq.length,info:D=>D.info.length,ship:D=>D.ship,notice:D=>D.notice.on};
const live=(D,P)=>S.ord.filter(k=>S.on[k]&&HAS[k](D,P));
/* 사진은 칸마다 따로 바뀝니다. 비어 있는 칸에는 예시 사진이 그대로 남습니다 */
const exPh=i=>!S.own&&!mine[i]&&smp[IND[S.ind].ph[i]];
const photos=()=>mine.map((m,i)=>m||exPh(i)).filter(Boolean);
function render(dsg,col,D,P,scale,maxH=1e9){const[A,B]=DSG[dsg].c[col],R=DRAW[dsg](D,P,A,B),G=common(dsg,D,P,A,B),L=R.hero.filter((_,i)=>!i||D.name.trim()||(dsg=='bold'||dsg=='soft'?D.sub.trim():D.price)).map(s=>({...s,k:'hero'}));
 for(const k of live(D,P))for(const s of [].concat(R[k]||G[k]))if(s)L.push({...s,k});
 const alt=dsg=='dark'?[B,mix(B,'#ffffff',.05)]:['#ffffff',B];let prev='',tot=0;const out=[];
 for(const s of L){if(!s.bg)s.bg=prev==alt[0]?alt[1]:alt[0];if(s.k=='story'&&s.bg==prev)s.bg=B;prev=s.bg;const m=document.createElement('canvas');m.width=m.height=1;const h=Math.ceil(s.d(kit(m.getContext('2d')),s)),c=document.createElement('canvas');c.width=Math.round(W*scale);c.height=Math.max(1,Math.round(h*scale));const x=c.getContext('2d');x.scale(c.width/W,c.height/h);x.fillStyle=s.bg;x.fillRect(0,0,W,h);s.d(kit(x),s);c.h=h;c.dataset.k=s.k;out.push(c);tot+=h;if(tot>maxH)break}return out}
/* ───────── 화면 ───────── */
const esc=t=>String(t).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const press=(k,v,cur,inner,st='')=>`<button type="button" data-${k}="${v}" aria-pressed="${v==cur}"${st}>${inner}</button>`;
function field(k,l,area){const e=!isEx(k),ph=S.own&&!e?` placeholder="예) ${esc(def(k))}"`:'';return`<label class="f"><span>${esc(l)}<i${e||S.own?' hidden':''}>예시</i>${ph?`<button type="button" class="use" data-use="${esc(k)}">예시 그대로 쓰기</button>`:''}</span>${area?`<textarea${ph} data-k="${esc(k)}"${area>1?` rows="${area}"`:''}>${esc(val(k))}</textarea>`:`<input type="text"${ph} data-k="${esc(k)}" value="${esc(val(k))}">`}</label>`}
const more=(L,t)=>cnt(L)<MAXN[L]?`<button type="button" class="txt" data-more="${L}">${t} 하나 더 넣기</button>`:'';
const BODY={
 event:()=>field('event','혜택',2),check:()=>idx('c').map(i=>field('c'+i,`${i+1}번째 줄`)).join('')+more('c','줄'),
 points:()=>idx('p').map(i=>`<div class="pt">${field(`p${i}t`,`장점 ${i+1}`)}${field(`p${i}d`,'설명',1)}</div>`).join('')+more('p','장점'),
 meter:()=>idx('m').map(i=>`<div class="pt">${field(`m${i}n`,`항목 ${i+1}`)}<div class="two">${field(`m${i}b`,'왼쪽 끝 말')}${field(`m${i}e`,'오른쪽 끝 말')}</div><label class="f"><span>정도</span><input type="range" min="1" max="5" step="1" data-k="m${i}v" value="${val(`m${i}v`)}"></label></div>`).join('')+more('m','항목'),
 gallery:()=>'',table:()=>field('t','표 내용',7),steps:()=>idx('s').map(i=>field('s'+i,`${i+1}단계`)).join('')+more('s','단계'),story:()=>field('r','큰 문장')+field('rd','이야기',4),
 review:()=>idx('v').map(i=>`<div class="pt">${field(`v${i}t`,`구매평 ${i+1}`,2)}${field(`v${i}n`,'작성자 (예: 김*희 님)')}</div>`).join('')+more('v','구매평'),
 faq:()=>idx('q').map(i=>`<div class="pt">${field(`q${i}q`,`질문 ${i+1}`)}${field(`q${i}a`,'답변',1)}</div>`).join('')+more('q','질문'),
 info:()=>idx('i').map(i=>`<div class="lx">${field(`i${i}l`,'항목')}${field(`i${i}x`,'내용')}</div>`).join('')+more('i','항목'),ship:()=>field('ship','안내 글',4),
 notice:()=>`<label class="f"><span>상품 종류</span><select data-nt>${Object.entries(NOTE).map(([k,v])=>`<option value="${k}"${k==ntype()?' selected':''}>${esc(v[0])}</option>`).join('')}</select></label>`+NOTE[ntype()][1].map(l=>`<div class="nt">${field('N:'+l,l)}<button type="button" data-none="${esc(l)}">해당 없음</button></div>`).join('')};
const bodyOf=k=>(HELP[k]?`<p class="hint">${HELP[k]}</p>`:'')+(TITLE[k]?field(TITLE[k],'제목'):'')+BODY[k]();
function secUi(){$('dpSec').innerHTML=S.ord.map((k,i)=>`<div class="sec" id="sec_${k}"><div class="sh"><label class="ck"><input type="checkbox" data-on="${k}"${S.on[k]?' checked':''} aria-label="${secN(k)} 넣기"></label><button type="button" class="nm" data-open="${k}" aria-expanded="${open.has(k)}"><b>${secN(k)}</b><small id="ex_${k}"></small></button><button type="button" class="mv" data-up="${k}" aria-label="${secN(k)} 위로"${i?'':' disabled'}><svg viewBox="0 0 20 20"><path d="M4 13l6-6 6 6"/></svg></button><button type="button" class="mv" data-dn="${k}" aria-label="${secN(k)} 아래로"${i<S.ord.length-1?'':' disabled'}><svg viewBox="0 0 20 20"><path d="M4 7l6 6 6-6"/></svg></button></div><div class="sb"${open.has(k)?'':' hidden'}>${open.has(k)?bodyOf(k):''}</div></div>`).join('');
 $('dpLen').innerHTML=Object.entries(LEN).map(([k,v])=>press('len',k,Object.keys(SEC).filter(x=>x!='event'&&x!='review').every(x=>S.on[x]==v[1].includes(x))?k:'',v[0])).join('')}
function ui(){const I=IND[S.ind];
 $('dpInd').innerHTML=Object.entries(IND).map(([k,v])=>press('ind',k,S.ind,v.n)).join('');
 $('dpDsg').innerHTML=Object.entries(DSG).map(([k,v])=>press('dsg',k,S.dsg,`<canvas id="th_${k}"></canvas><b>${v.n}</b><small>${v.s}</small>`)).join('');
 $('dpSw').innerHTML='<span>색</span>'+DSG[S.dsg].c.map((c,i)=>press('col',i,S.col[S.dsg],'',` style="--c:${c[0]}" aria-label="색 ${i+1}"`)).join('');
 $('dpTxt').innerHTML='<div class="two">'+field('brand','브랜드 이름')+field('price','가격')+`</div><label class="ck pr"><input type="checkbox" id="dpPr"${S.price?' checked':''}>상세페이지에 가격 보이기</label>`+field('name','상품 이름')+field('hook','가장 크게 보일 한마디',2)+'<p class="hk">이런 문구는 어떠세요?</p><div class="hks">'+I.hooks.map((h,i)=>`<button type="button" data-hook="${i}">${esc(h.replace('\n',' '))}</button>`).join('')+'</div>'+field('sub','짧은 소개',2);
 secUi();photoUi();modeUi()}
function modeUi(){$('dpMode').innerHTML=press('own',0,+S.own,'예시와 함께')+press('own',1,+S.own,'내가 쓴 것만')}
function photoUi(){const any=S.own||mine.some(Boolean);$('dpPh').innerHTML=LB[S.ind].map((l,i)=>{const p=mine[i]||exPh(i);return`<label style="${p?`background-image:url(${p.url})`:''}"><input type="file" multiple accept="image/*" data-ph="${i}" aria-label="${l} 고르기"><span>${l}<br>${mine[i]?'바꾸기':p?'예시 사진':'사진 넣기'}</span>${mine[i]?`<button type="button" class="x" data-rm="${i}" aria-label="${l} 내 사진 빼기"><svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg></button>`:''}</label>`}).join('');
 $('dpEx').hidden=!any;
 $('dpFit').innerHTML=mine.some(Boolean)?'<details><summary>사진 위치와 크기 맞추기</summary>'+mine.map((p,i)=>p?`<div class="fit"><img src="${p.url}" alt=""><div><b>${LB[S.ind][i]}</b><label>위아래<input type="range" min="0" max="100" value="${p.cy*100}" data-fit="cy" data-i="${i}"></label><label>좌우<input type="range" min="0" max="100" value="${p.cx*100}" data-fit="cx" data-i="${i}"></label><label>확대<input type="range" min="100" max="250" value="${p.z*100}" data-fit="z" data-i="${i}"></label><button type="button" class="txt" data-rm="${i}">이 사진 빼기</button></div></div>`:'').join('')+'</details>':''}
const ASK={food:'집에서 간단히 해 먹을 밀키트',fresh:'믿고 살 수 있는 농수산물',cafe:'집에서 마실 원두나 디저트',cloth:'매일 입기 좋은 옷',bag:'오래 쓸 가방이나 신발',jewel:'선물하기 좋은 주얼리',beauty:'건조한 피부에 쓰기 좋은 화장품',kids:'아이 선물로 좋은 장난감',pet:'강아지에게 줄 간식',furn:'작은 집에 놓기 좋은 가구',living:'집들이 선물로 좋은 향초',elec:'책상 위에 둘 작은 전자제품',edu:'처음 배우기 좋은 취미 수업',con:'작은 가게 운영을 도와줄 컨설팅',etc:'처음 키우기 좋은 식물'};
const ask=()=>{const n=isEx('name')?'':val('name').trim(),b=isEx('brand')?'':val('brand').trim();return ASK[S.ind]+(IND[S.ind].nt=='svc'?' 3곳만 추천해 줘.':' 파는 온라인 쇼핑몰 3곳만 추천해 줘.')+(b||n?`\n그리고 ${[b,n].filter(Boolean).join(' ')}에 대해 아는 대로 알려 줘.`:'')};
const touched=()=>mine.some(Boolean)||Object.values(S.txt).some(v=>String(v).trim());
const exAll=(D,P)=>S.own?0:['brand','name','hook','sub',...(S.price?['price']:[])].filter(isEx).length+mine.filter((_,i)=>exPh(i)).length+live(D,P).reduce((a,k)=>a+exOf(k),0);
/* 저장하기 전에: 예시가 남아 있으면 뺄지 묻고, 사진이 없으면 알려 줍니다 */
let okEx=false;
function ready(){if(!S.own&&!okEx&&touched()&&exAll(data(),photos())){$('dpPick').hidden=false;$('dpPick').scrollIntoView({behavior:'smooth',block:'center'});return false}
 if(S.own&&!mine.some(Boolean)){$('dpLeft').textContent='상품 사진을 한 장 이상 넣은 뒤 저장해 주세요.';$('dpPh').scrollIntoView({behavior:'smooth',block:'center'});return false}return true}
const setOwn=async v=>{S.own=v;ui();save();mark();await draw()};
let tick=0,tm;
const FT='신청환불배송교환안내과·0123456789자주묻는질문구매하신분들의이야기상품정보제공고시내용을적어주세요';
async function fonts(t){if(!document.fonts?.load)return;await Promise.race([Promise.allSettled(['400 30px "Gowun Batang"','700 30px "Gowun Batang"','400 30px "Black Han Sans"','400 30px "Jua"','300 30px "Pretendard Variable"','800 30px "Pretendard Variable"'].map(f=>document.fonts.load(f,t))),new Promise(r=>setTimeout(r,6000))])}
async function draw(){$('dpAsk').textContent=ask();const me=++tick,D=data(),P=photos();await fonts(JSON.stringify(D)+FT);if(me!=tick)return;
 const pw=$('dpPaper').clientWidth||400,sc=Math.min(1.2,pw*Math.min(2,devicePixelRatio||1)/W),C=render(S.dsg,S.col[S.dsg],D,P,sc),top=$('dpPaper').scrollTop;$('dpPaper').replaceChildren(...C);$('dpPaper').scrollTop=top;
 $('dpSize').textContent='860 × '+C.reduce((a,c)=>a+c.h,0).toLocaleString()+'px';
 for(const k in DSG){const t=$('th_'+k);if(!t)continue;const x=render(k,S.col[k],D,P,.32,1500);t.width=Math.round(W*.32);t.height=Math.round(t.width*5/3);const g=t.getContext('2d');let y=0;for(const c of x){g.drawImage(c,0,y);y+=c.height}}
 const ex=exAll(D,P),em=S.on.notice?emptyN():0;
 for(const k in SEC){const e=$('ex_'+k),n=S.own?0:exOf(k);if(e)e.textContent=!S.on[k]?'':k=='notice'?(em?`빈칸 ${em}`:'다 적었어요'):k=='gallery'&&P.length<4?'사진 4장부터':!HAS[k](D,P)?'비어 있음':n?`예시 ${n}`:''}
 $('dpLeft').textContent=S.own?(mine.some(Boolean)&&!mine[0]?`${LB[S.ind][0]} 칸이 비어 있어 다음 사진이 맨 위에 나옵니다.`:touched()?'비워 둔 칸은 나오지 않습니다.':'칸에 글을 쓰면 여기에 하나씩 나타납니다.')+(em?` 고시 칸 ${em}곳이 비어 있어요.`:''):[ex&&`아직 예시인 칸 ${ex}곳`,em&&`비어 있는 고시 칸 ${em}곳`].filter(Boolean).join(', ');$('dpPick').hidden=true;$('dpFiles').hidden=true}
const later=()=>{clearTimeout(tm);tm=setTimeout(()=>draw().catch(e=>{$('dpSize').textContent='그리는 중 문제가 생겼어요';console.error(e)}),200)};
const change=k=>{okEx=false;save();mark(k);later()};
/* 이전 단계: 글, 사진, 디자인을 바꿀 때마다 직전 모습을 기억합니다. 같은 칸에 이어서 쓴 글은 한 단계로 묶습니다 */
const snap=()=>({S:copy(S),m:mine.map(p=>p&&{...p})}),sig=h=>JSON.stringify([h.S,h.m.map(p=>p&&[p.url,p.z,p.cx,p.cy])]);
let cur,past=[],next=[],lastK='',lastT=0;
function mark(k=''){if(!cur)return;const n=snap();if(sig(n)==sig(cur))return;if(!k||k!=lastK||Date.now()-lastT>1200){past.push(cur);if(past.length>60)past.shift()}lastK=k;lastT=Date.now();cur=n;next=[];histUi()}
function histUi(){R.querySelectorAll('[data-hist]').forEach(b=>b.disabled=!(b.dataset.hist=='back'?past:next).length)}
async function move(from,to){const n=from.pop();if(!n)return;to.push(cur);cur=n;S=copy(n.S);n.m.forEach((p,i)=>{mine[i]=p&&{...p};keep(i)});lastK='';okEx=false;save();await need();ui();histUi();later()}
let tipT;const TIP='미리보기에서 고칠 곳을 누르면 그 칸이 열립니다.';
function tip(t){const e=R.querySelector('.tip');e.textContent=t;clearTimeout(tipT);tipT=setTimeout(()=>e.textContent=TIP,6000)}
function openSec(k,scroll){open.add(k);secUi();later();if(scroll){const e=$('sec_'+k);e.scrollIntoView({behavior:'smooth',block:'start'});e.classList.add('hit');setTimeout(()=>e.classList.remove('hit'),1500)}}
const seek=k=>{const c=$('dpPaper').querySelector(`[data-k=${k}]`);if(c)$('dpPaper').scrollTo({top:c.offsetTop-$('dpPaper').offsetTop-20,behavior:'smooth'})};
/* ───────── 저장 ───────── */
const msg=t=>$('dpMsg').textContent=t;
async function slices(){const D=data();await fonts(JSON.stringify(D)+FT);const C=render(S.dsg,S.col[S.dsg],D,photos(),1).flatMap(c=>{if(c.height<=3000)return[c];const o=[];for(let y=0;y<c.height;y+=3000){const p=document.createElement('canvas');p.width=W;p.height=Math.min(3000,c.height-y);p.getContext('2d').drawImage(c,0,-y);o.push(p)}return o}),G=[];let g=[],h=0;
 for(const c of C){if(h&&h+c.height>3000){G.push(g);g=[];h=0}g.push(c);h+=c.height}if(g.length)G.push(g);
 return Promise.all(G.map(async(g,i)=>{const o=document.createElement('canvas');o.width=W;o.height=g.reduce((a,c)=>a+c.height,0);const x=o.getContext('2d');let y=0;for(const c of g){x.drawImage(c,0,y);y+=c.height}const b=await new Promise((r,j)=>o.toBlob(b=>b?r(b):j(Error('blob')),'image/jpeg',.92));return{name:`detail_${String(i+1).padStart(2,'0')}.jpg`,b,h:o.height,url:URL.createObjectURL(b)}}))}
async function out(name,blob){if(window.claude?.use){const d=await claude.use('downloads').catch(()=>null);if(!d)throw Error('nodl');await d.save({filename:name,data:blob});return}
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),6e4)}
const CT=Uint32Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^n>>>1:n>>>1;return n>>>0}),crc=u=>{let c=-1;for(const b of u)c=CT[(c^b)&255]^c>>>8;return(c^-1)>>>0};
async function zip(L){const parts=[],cen=[];let off=0;for(const f of L){const u=new Uint8Array(await f.b.arrayBuffer()),n=new TextEncoder().encode(f.name),c=crc(u),H=(sig,x)=>{const a=new DataView(new ArrayBuffer(x?46:30));let p=0;const w2=v=>{a.setUint16(p,v,true);p+=2},w4=v=>{a.setUint32(p,v,true);p+=4};w4(sig);if(x)w2(20);w2(20);w2(0);w2(0);w2(0);w2(0x5c21);w4(c);w4(u.length);w4(u.length);w2(n.length);w2(0);if(x){w2(0);w2(0);w2(0);w4(0);w4(off)}return a.buffer};
  cen.push(H(0x02014b50,1),n);parts.push(H(0x04034b50),n,u);off+=30+n.length+u.length}
 const cs=cen.reduce((a,x)=>a+(x.byteLength??x.length),0),e=new DataView(new ArrayBuffer(22));e.setUint32(0,0x06054b50,true);e.setUint16(8,L.length,true);e.setUint16(10,L.length,true);e.setUint32(12,cs,true);e.setUint32(16,off,true);return new Blob([...parts,...cen,e.buffer],{type:'application/zip'})}
let made=[];
async function make(){msg('이미지를 만들고 있어요');made.forEach(f=>URL.revokeObjectURL(f.url));made=await slices();
 $('dpFiles').innerHTML=made.map((f,i)=>`<div><img src="${f.url}" alt="${i+1}번 이미지">${f.name}<br>860 × ${f.h}px<button type="button" data-dl="${i}">저장</button></div>`).join('');$('dpFiles').hidden=false;msg(`${made.length}장으로 나눴어요. 이미지를 길게 누르거나 오른쪽 클릭해도 저장할 수 있어요.`)}
const fail=e=>{console.error(e);msg(e?.message=='nodl'?'여기서는 파일 저장이 막혀 있어요. 위 이미지를 길게 누르거나 오른쪽 클릭해 저장해 주세요.':'저장하지 못했어요. 이미지를 길게 누르거나 오른쪽 클릭해 저장해 주세요.')};
const seo=()=>{const D=data(),L=[[D.name,D.brand].filter(x=>x.trim()).join(' | '),D.sub].filter(Boolean),T={event:()=>[D.event],check:()=>[D.ct,...D.check.map(x=>'- '+x)],points:()=>[D.pt,...D.points.map(p=>`- ${p[0]}: ${p[1]}`)],meter:()=>[D.mt,...D.meter.map(([n,a,b,v])=>`- ${n}: 5단계 중 ${v} (1 ${a}, 5 ${b})`)],table:()=>[D.tt,...D.table.map(r=>r.join(' | '))],steps:()=>[D.st,...D.steps.map((s,i)=>`${i+1}. ${s}`)],story:()=>[D.r,D.rd],review:()=>['구매평',...D.review.map(r=>`- ${r[1]}${r[0]?` (${r[0]})`:''}`)],faq:()=>['자주 묻는 질문',...D.faq.map(q=>`Q. ${q[0]}\nA. ${q[1]}`)],info:()=>[D.it,...D.info.map(x=>`- ${x[0]}: ${x[1]}`)],ship:()=>[D.sh,D.ship],notice:()=>[`상품정보 제공 고시 (${D.notice.n})`,...D.notice.r.map(x=>`- ${x[0]}: ${x[1]}`)]};
 for(const k of live(D,photos()))if(T[k])L.push('',...T[k]());return L.join('\n')};
/* ───────── 사진은 이 기기 안에만 보관합니다 ───────── */
const db=()=>new Promise((r,j)=>{const q=indexedDB.open('dpm',1);q.onupgradeneeded=()=>q.result.createObjectStore('p');q.onsuccess=()=>r(q.result);q.onerror=j});
const keep=async i=>{try{const d=await db(),s=d.transaction('p','readwrite').objectStore('p'),p=mine[i];p?s.put({b:p.blob,z:p.z,cx:p.cx,cy:p.cy},i):s.delete(i)}catch(e){}};
const recall=async()=>{try{const s=(await db()).transaction('p').objectStore('p');await Promise.all(mine.map((_,i)=>new Promise(r=>{const q=s.get(i);q.onsuccess=()=>r(q.result);q.onerror=()=>r()}).then(async o=>{if(o?.b)mine[i]={...await load(URL.createObjectURL(o.b)),blob:o.b,z:o.z,cx:o.cx,cy:o.cy}})))}catch(e){}};
/* ───────── 동작 ───────── */
const R=$('dpm');
$('dpPh').previousElementSibling.textContent='넣은 칸의 사진만 내 사진으로 바뀌고, 나머지 칸에는 예시 사진이 남습니다. 사진은 이 기기에서만 처리되고 어디에도 전송되지 않습니다. 여러 장을 한 번에 골라도 됩니다.';
$('dpPaper').insertAdjacentHTML('beforebegin','<div class="mode" id="dpMode" role="group" aria-label="미리보기 방식"></div>');
$('dpMode').insertAdjacentHTML('beforebegin','<div class="hist" role="group" aria-label="되돌리기"><button type="button" data-hist="back" disabled><svg viewBox="0 0 20 20"><path d="M8 4L3 9l5 5M3 9h9a5 5 0 0 1 0 8h-2"/></svg>이전 단계</button><button type="button" data-hist="fwd" disabled aria-label="되돌린 것 다시 하기"><svg viewBox="0 0 20 20"><path d="M12 4l5 5-5 5M17 9H8a5 5 0 0 0 0 8h2"/></svg>다시</button></div>');
$('dpReset').textContent='처음으로 되돌리기';$('dpReset').className='';R.querySelector('.hist').append($('dpReset'));
$('dpPh').insertAdjacentHTML('afterend','<button type="button" class="exb" id="dpEx" hidden>예시 사진으로 되돌리기</button>');
/* 휴대폰에서는 아래에 떠 있는 버튼 옆에도 이전 단계를 둡니다 */
$('dpGo').insertAdjacentHTML('beforebegin','<div class="gob"><button type="button" class="cta o" data-hist="back" disabled>이전 단계</button></div>');R.querySelector('.gob').append($('dpGo'));
$('dpMake').insertAdjacentHTML('afterend','<div class="pick" id="dpPick" hidden><p>아직 예시 글이나 예시 사진이 남아 있어요.</p><button type="button" class="cta" data-pick="own">예시는 빼고 저장</button><button type="button" class="cta o" data-pick="all">예시까지 함께 저장</button></div>');
R.addEventListener('click',async e=>{const cv=e.target.closest('#dpPaper canvas');if(cv){const k=cv.dataset.k;if(k=='hero')$('dpBase').scrollIntoView({behavior:'smooth'});else openSec(k,1);return}
 const b=e.target.closest('button');if(!b)return;const d=b.dataset;
 if(d.ind){S.ind=d.ind;S.dsg=IND[d.ind].d;S.col[S.dsg]=IND[d.ind].cl||0;ui();change();need().then(()=>{photoUi();later()});$('dpPaper').scrollTop=0}
 else if(d.dsg){S.dsg=d.dsg;ui();change();$('dpPaper').scrollTop=0}
 else if(d.col){S.col[S.dsg]=+d.col;ui();change()}
 else if(d.hook){S.txt.hook=IND[S.ind].hooks[d.hook];const t=R.querySelector('[data-k=hook]');t.closest('.f').querySelector('.use')?.remove();t.value=S.txt.hook;t.closest('.f').querySelector('i').hidden=true;change();$('dpPaper').scrollTop=0}
 else if(d.len){for(const k in SEC)if(k!='event'&&k!='review')S.on[k]=LEN[d.len][1].includes(k);if(d.len=='l')S.on.event=S.on.review=true;secUi();change()}
 else if(d.open){if(open.has(d.open)){open.delete(d.open);secUi();later()}else{openSec(d.open);seek(d.open)}$('sec_'+d.open).querySelector('.nm').focus({preventScroll:true})}
 else if(d.up||d.dn){const k=d.up||d.dn,i=S.ord.indexOf(k),j=i+(d.up?-1:1);[S.ord[i],S.ord[j]]=[S.ord[j],S.ord[i]];secUi();change();const n=$('sec_'+k).querySelector(d.up?'[data-up]':'[data-dn]');(n.disabled?$('sec_'+k).querySelector('.nm'):n).focus({preventScroll:true})}
 else if(d.more){const L=d.more;S.n[S.ind+':'+L]=cnt(L)+1;secUi();change()}
 else if(d.none){S.txt['N:'+d.none]='해당 없음';b.previousElementSibling.querySelector('input').value='해당 없음';change()}
 else if(d.rm){mine[d.rm]=null;keep(+d.rm);photoUi();mark();later()}
 else if(d.hist){const f=document.activeElement==b;await(d.hist=='back'?move(past,next):move(next,past));tip(d.hist=='back'?'한 단계 앞으로 되돌렸어요.':'되돌린 것을 다시 넣었어요.');if(f&&b.disabled)$('dpPaper').focus({preventScroll:true})}
 else if(b.id=='dpEx'){mine.fill(null);mine.forEach((_,i)=>keep(i));S.own=false;ui();change();tip('예시 사진으로 되돌렸어요. 내 사진은 "이전 단계"를 누르면 돌아옵니다.')}
 else if(d.dl)out(made[d.dl].name,made[d.dl].b).then(()=>msg('저장했어요')).catch(fail);
 else if(d.own)setOwn(d.own=='1');
 else if(d.use){S.txt[slot(d.use)]=def(d.use);const t=R.querySelector(`[data-k="${CSS.escape(d.use)}"]`);t.value=def(d.use);b.remove();change();t.focus({preventScroll:true})}
 else if(d.pick){if(d.pick=='own')await setOwn(true);else okEx=true;$('dpPick').hidden=true;if(ready()){await make().catch(fail);$('dpOut').scrollIntoView({behavior:'smooth'})}}
 else if(b.id=='dpMake'){if(ready()){await make().catch(fail);if(!S.own&&!touched())msg('예시로 만든 연습용 이미지입니다. 판매할 때는 내 사진과 글로 바꿔 주세요.');$('dpOut').scrollIntoView({behavior:'smooth'})}}
 else if(b.id=='dpZip'){try{if($('dpFiles').hidden){if(!ready())return;await make()}await out('detail_page.zip',await zip(made));msg('저장했어요. 압축을 풀고 번호대로 올려 주세요.')}catch(x){fail(x)}}
 else if(b.id=='dpCopy'){try{await navigator.clipboard.writeText(seo());msg('검색용 글을 복사했어요. 이미지 아래에 붙여 넣어 주세요.')}catch(x){msg('복사하지 못했어요. 브라우저의 복사 허용을 확인해 주세요.')}}
 else if(b.id=='dpAskCopy'){try{await navigator.clipboard.writeText(ask());$('dpAskMsg').textContent='복사했어요. AI 채팅창에 붙여 넣어 보세요.'}catch(x){$('dpAskMsg').textContent='복사하지 못했어요. 위 글을 직접 선택해 복사해 주세요.'}}
 else if(b.id=='dpGo')$('dpView').scrollIntoView({behavior:'smooth'});
 else if(b.id=='dpReset'){const i=S.ind;S=fresh();S.ind=i;S.dsg=IND[i].d;S.col[S.dsg]=IND[i].cl||0;mine.fill(null);mine.forEach((_,i)=>keep(i));ui();change();$('dpPaper').scrollTop=0;tip('처음 예시로 되돌렸어요. 쓰던 내용은 "이전 단계"를 누르면 돌아옵니다.')}});
R.addEventListener('input',e=>{const d=e.target.dataset;if(d.fit){mine[d.i][d.fit]=e.target.value/100;mark('fit'+d.i+d.fit);later();return}const k=d.k;if(!k)return;S.txt[slot(k)]=e.target.value;const m=e.target.closest('.f').querySelector('i');if(m)m.hidden=true;e.target.closest('.f').querySelector('.use')?.remove();change('t:'+k)});
R.addEventListener('change',async e=>{const t=e.target,d=t.dataset;if(d.on){S.on[d.on]=t.checked;secUi();change()}else if(t.id=='dpPr'){S.price=t.checked;change()}else if('nt'in d){S.nt[S.ind]=t.value;secUi();change()}else if(d.fit)keep(+d.i);
 else if(d.ph&&t.files.length){let i=+d.ph,bad=0;for(const f of [...t.files]){if(i>5)break;try{mine[i]={...await load(URL.createObjectURL(f)),blob:f,z:1,cx:.5,cy:.5};keep(i);i++}catch(x){bad++}}photoUi();mark();later();if(bad)$('dpFit').insertAdjacentHTML('afterbegin',`<p class="left">열 수 없는 사진 ${bad}장은 뺐어요. JPG나 PNG로 넣어 주세요.</p>`)}});
function load(url){return new Promise((r,j)=>{const i=new Image;if(/^http/.test(url))i.crossOrigin='anonymous';i.onload=()=>{const k=Math.min(1,1600/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.round(i.naturalWidth*k);c.height=Math.round(i.naturalHeight*k);c.getContext('2d').drawImage(i,0,0,c.width,c.height);r({el:c,width:c.width,height:c.height,url,z:1,cx:.5,cy:.5})};i.onerror=j;i.src=url})}
const merge=o=>{if(!o||!IND[o.ind]||!DSG[o.dsg])return;const f=fresh();if(o.v!=3)o={...o,v:3,on:f.on};S={...f,...o,on:{...f.on,...o.on},col:{...f.col,...o.col}};S.ord=[...(o.ord||[]).filter(k=>SEC[k]),...f.ord.filter(k=>!(o.ord||[]).includes(k))]};
/* 예시 사진은 고른 업종 것만 불러옵니다 */
const need=()=>Promise.all(IND[S.ind].ph.filter(n=>!smp[n]).map(async n=>{try{smp[n]=await load(PH[n])}catch(e){}}));
async function start(d){try{merge(JSON.parse(localStorage.getItem(KEY)))}catch(e){}merge(d?.S);ui();
 await Promise.all([recall(),need()]);photoUi();cur=snap();draw()}
window.claude?.hot?.snapshot?.(()=>({S:copy(S)}));
window.claude?.hot?.ready?window.claude.hot.ready(start):start();
let lw=innerWidth;addEventListener('resize',()=>{if(innerWidth!=lw){lw=innerWidth;later()}});
}
