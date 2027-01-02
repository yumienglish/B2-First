/* =====================================================================
   B2 First Adventure – DỮ LIỆU BÀI HỌC
   (sách Grammar and Vocabulary for First and First for Schools)
   ---------------------------------------------------------------------
   • OPEN_WEEK: tuần đang mở. LESSONS[tuần] = mảng các bài của tuần (link ?w=tuần&b=số bài), mỗi bài nộp riêng.
     Tuần 1 = Grammar Unit 1 + Vocabulary Unit 25 (?w=1&b=1, ?w=1&b=2) · tuần 2 = Grammar Unit 2 (?w=2&b=1).
   • copy: false = ô New words chỉ để học (không bắt chép vở). drag: true = kéo thả / chạm từ trong khung vào chỗ trống.
   • ai / grammarImg / wordsImg = tên hình minh hoạ tạo bằng ChatGPT trong img/ai/<tên>.jpg (chưa có file thì tự ẩn).
     Các bài tuần trước vẫn mở để học sinh xem lại. Cô xem trước bài chưa mở: ?w=2&preview
   • Chữ highlight (bấm xem nghĩa + máy đọc): {{khoá}} hoặc {{khoá|chữ hiển thị}}; khoá phải có trong VOCAB.
   • newWords = ô "New words" (chép vở), CHỈ bài Vocabulary: từ thuộc nội dung chính của bài (B1 trở lên, từ dễ hơn chỉ khi ít gặp).
     newWordsAfter = từ chính nhưng là đáp án → chỉ hiện trong ô New words sau khi nộp xong.
     KHÔNG lấy từ trong câu lệnh đề bài (vẫn highlight), KHÔNG lấy từ là đáp án chưa hiện ra.
     Từ quá hiếm (C2, văn chương) chỉ highlight trong bài.
   • Chỗ làm bài:
       ((a/*b))          chọn 1 – dấu * là đáp án đúng
       [[x|y]]           ô gõ chữ, nhiều đáp án đúng ngăn bằng |
   • h: gợi ý (tiếng Việt, ngắn), chỉ hiện khi làm lại câu sai, KHÔNG ghi đáp án.
   • Bài: part = tiêu đề phần · stack = lựa chọn dài xếp dọc · type 'text' = đoạn văn, chỗ trống đánh số 1, 2, 3…
     box = khung từ (~ = từ đã dùng ở ví dụ) · only = chỉ chấp nhận từ trong khung · sents = câu A–G (Reading Part 6)
     track = audio trong audio/ · img = ảnh trong img/ · tip = mẹo làm bài
   ===================================================================== */
// tuần 2 = Grammar Unit 2 (mở 24/11) · tuần 3 = Grammar Unit 3 + Vocabulary Unit 27 (mở 1/12) · tuần 4 = G4 + V28 (13/12) · tuần 5 = G5 + V29 (26/12)
/* ---- MỞ TUẦN ----
   OPEN_WEEK_SET = tuần mở tay (như trước đây). OPEN_DATES = ngày TỰ MỞ từng tuần (0h giờ Việt Nam), VD { 3: '2026-12-01', 4: '2026-12-08' }:
   đến ngày đó tuần tự mở, không cần sửa số. Chỉ tự mở khi tuần đó đã có bài. Tuần chưa mở vẫn xem trước được bằng ?preview. */
const OPEN_WEEK_SET = 3;
const OPEN_DATES = { 4: '2026-12-13' }; // cô 25/12 (Duyệt 47 a): tuần 5 CHƯA mở tới khi Huy, Khánh, Hoàn xong tuần 4 – bot kiểm rồi thêm lại 5: '<ngày>' // tuần 4 (G4 + V28) + Boss 1 tự mở 0h 13/12 · cô chọn 19/12: tuần 5 (G5 + V29) tự mở 0h 26/12

// Máy chủ nhận bài (Code.gs dùng chung với các trang BTVN khác)
const SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyAom9bBpL0ms0VD7_bz5w691011llkFzttYSjKDyRyMCjLLeUZ4EZGGJLtLMFWuiV4sA/exec';

/* ---------- TỪ MỚI: w = từ đọc to, ipa, vi = nghĩa tiếng Việt ---------- */
const VOCAB = {
  /* Unit 1 – Present tenses */
  'mend':           { w: 'mend', ipa: '/mend/', vi: 'sửa chữa (đồ bị hỏng)' },
  'pie':            { w: 'pie', ipa: '/paɪ/', vi: 'bánh nướng có nhân' },
  'odd':            { w: 'odd', ipa: '/ɒd/', vi: 'kỳ lạ, khác thường' },
  'suit':           { w: 'suit', ipa: '/suːt/', vi: 'bộ com-lê (áo vest + quần)' },
  'rude':           { w: 'rude', ipa: '/ruːd/', vi: 'thô lỗ, bất lịch sự' },
  'manners':        { w: 'manners', ipa: '/ˈmænəz/', vi: 'cách cư xử, phép lịch sự' },
  'bad-tempered':   { w: 'bad-tempered', ipa: '/ˌbædˈtempəd/', vi: 'nóng tính, hay cáu' },
  'in public':      { w: 'in public', ipa: '/ɪn ˈpʌblɪk/', vi: 'trước mặt mọi người, nơi công cộng' },
  'period':         { w: 'period', ipa: '/ˈpɪəriəd/', vi: 'giai đoạn, thời kỳ' },
  'motel':          { w: 'motel', ipa: '/məʊˈtel/', vi: 'nhà nghỉ ven đường (cho người đi ô tô)' },
  'portions':       { w: 'portions', ipa: '/ˈpɔːʃnz/', vi: 'suất ăn, khẩu phần' },
  'scenery':        { w: 'scenery', ipa: '/ˈsiːnəri/', vi: 'phong cảnh' },
  'behave':         { w: 'behave', ipa: '/bɪˈheɪv/', vi: 'cư xử' },
  'manner':         { w: 'manner', ipa: '/ˈmænə/', vi: 'cách, thái độ (in a friendly manner = một cách thân thiện)' },
  'strangers':      { w: 'strangers', ipa: '/ˈstreɪndʒəz/', vi: 'người lạ' },
  'realise':        { w: 'realise', ipa: '/ˈrɪəlaɪz/', vi: 'nhận ra' },
  'serve':          { w: 'serve', ipa: '/sɜːv/', vi: 'phục vụ, dọn (món ăn)' },
  'sound engineer': { w: 'sound engineer', ipa: '/ˈsaʊnd endʒɪˌnɪə/', vi: 'kỹ sư âm thanh' },
  'disc jockey':    { w: 'disc jockey', ipa: '/ˈdɪsk dʒɒki/', vi: 'DJ, người chọn và phát nhạc' },
  'venue':          { w: 'venue', ipa: '/ˈvenjuː/', vi: 'địa điểm tổ chức (buổi diễn, sự kiện)' },
  'rehearse':       { w: 'rehearse', ipa: '/rɪˈhɜːs/', vi: 'tập dượt (trước buổi diễn)' },
  'equipment':      { w: 'equipment', ipa: '/ɪˈkwɪpmənt/', vi: 'thiết bị' },
  'performers':     { w: 'performers', ipa: '/pəˈfɔːməz/', vi: 'người biểu diễn' },
  'appreciate':     { w: 'appreciate', ipa: '/əˈpriːʃieɪt/', vi: 'trân trọng, đánh giá cao' },
  'portable':       { w: 'portable', ipa: '/ˈpɔːtəbl/', vi: 'xách tay, dễ mang theo' },
  'quality':        { w: 'quality', ipa: '/ˈkwɒləti/', vi: 'phẩm chất, tố chất' },
  'practical':      { w: 'practical', ipa: '/ˈpræktɪkl/', vi: 'thực tế, thực hành' },

  /* Unit 25 – Earth, sea and sky */
  'bank':           { w: 'bank', ipa: '/bæŋk/', vi: 'bờ (sông)' },
  'orchards':       { w: 'orchards', ipa: '/ˈɔːtʃədz/', vi: 'vườn cây ăn quả' },
  'peaks':          { w: 'peaks', ipa: '/piːks/', vi: 'đỉnh núi' },
  'pine':           { w: 'pine', ipa: '/paɪn/', vi: 'cây thông' },
  'slopes':         { w: 'slopes', ipa: '/sləʊps/', vi: 'sườn dốc' },
  'springs':        { w: 'springs', ipa: '/sprɪŋz/', vi: 'suối (nước phun lên từ lòng đất)' },
  'streams':        { w: 'streams', ipa: '/striːmz/', vi: 'dòng suối nhỏ' },
  'tracks':         { w: 'tracks', ipa: '/træks/', vi: 'đường mòn' },
  'valleys':        { w: 'valleys', ipa: '/ˈvæliz/', vi: 'thung lũng' },
  'vegetation':     { w: 'vegetation', ipa: '/ˌvedʒəˈteɪʃn/', vi: 'thảm thực vật, cây cối' },
  'surrounded':     { w: 'surrounded', ipa: '/səˈraʊndɪd/', vi: 'được bao quanh' },
  'towering':       { w: 'towering', ipa: '/ˈtaʊərɪŋ/', vi: 'cao chót vót' },
  'snow-capped':    { w: 'snow-capped', ipa: '/ˈsnəʊ kæpt/', vi: 'có tuyết phủ trên đỉnh' },
  'dense':          { w: 'dense', ipa: '/dens/', vi: 'rậm rạp, dày đặc' },
  'shallow':        { w: 'shallow', ipa: '/ˈʃæləʊ/', vi: 'nông, cạn' },
  'landscape':      { w: 'landscape', ipa: '/ˈlændskeɪp/', vi: 'phong cảnh (đất đai, núi đồi)' },
  'breathtaking':   { w: 'breathtaking', ipa: '/ˈbreθteɪkɪŋ/', vi: 'đẹp ngoạn mục' },
  'fertile':        { w: 'fertile', ipa: '/ˈfɜːtaɪl/', vi: 'màu mỡ' },
  'winding':        { w: 'winding', ipa: '/ˈwaɪndɪŋ/', vi: 'quanh co, uốn lượn' },
  'emerge':         { w: 'emerge', ipa: '/iˈmɜːdʒ/', vi: 'trồi lên, xuất hiện' },
  'tend to':        { w: 'tend to', ipa: '/ˈtend tə/', vi: 'thường hay, có xu hướng' },
  'wildlife':       { w: 'wildlife', ipa: '/ˈwaɪldlaɪf/', vi: 'động vật hoang dã' },
  'cultivated':     { w: 'cultivated', ipa: '/ˈkʌltɪveɪtɪd/', vi: '(đất) được trồng trọt, canh tác' },
  'mountainous':    { w: 'mountainous', ipa: '/ˈmaʊntənəs/', vi: 'có nhiều núi' },
  'muddy':          { w: 'muddy', ipa: '/ˈmʌdi/', vi: 'lầy lội, đục bùn' },
  'steep':          { w: 'steep', ipa: '/stiːp/', vi: 'dốc đứng' },
  'narrow':         { w: 'narrow', ipa: '/ˈnærəʊ/', vi: 'hẹp' },
  'wild':           { w: 'wild', ipa: '/waɪld/', vi: '(đất) hoang dã, tự nhiên' },
  'flat':           { w: 'flat', ipa: '/flæt/', vi: 'bằng phẳng' },
  'gentle':         { w: 'gentle', ipa: '/ˈdʒentl/', vi: '(dốc) thoai thoải' },
  'freeze':         { w: 'freeze', ipa: '/friːz/', vi: 'đóng băng (freeze – froze – frozen)' },
  'globe':          { w: 'globe', ipa: '/ɡləʊb/', vi: 'quả địa cầu, thế giới' },
  'mist':           { w: 'mist', ipa: '/mɪst/', vi: 'sương mù' },
  'tropic':         { w: 'tropic', ipa: '/ˈtrɒpɪk/', vi: 'vùng nhiệt đới' },
  'forecast':       { w: 'forecast', ipa: '/ˈfɔːkɑːst/', vi: 'dự báo (thời tiết)' },
  'crash':          { w: 'crash', ipa: '/kræʃ/', vi: 'đập mạnh vào' },
  'stormy':         { w: 'stormy', ipa: '/ˈstɔːmi/', vi: 'có bão, giông gió' },
  /* Từ chính là đáp án: chỉ hiện trong ô New words sau khi nộp xong (newWordsAfter) */
  'trunks':         { w: 'trunks', ipa: '/trʌŋks/', vi: 'thân cây' },
  'sunlight':       { w: 'sunlight', ipa: '/ˈsʌnlaɪt/', vi: 'ánh nắng, ánh sáng mặt trời' },
  'soil':           { w: 'soil', ipa: '/sɔɪl/', vi: 'đất (trồng cây)' },
  'roots':          { w: 'roots', ipa: '/ruːts/', vi: 'rễ cây' },
  'branches':       { w: 'branches', ipa: '/ˈbrɑːntʃɪz/', vi: 'cành cây' },
  'insects':        { w: 'insects', ipa: '/ˈɪnsekts/', vi: 'côn trùng' },
  'frozen':         { w: 'frozen', ipa: '/ˈfrəʊzn/', vi: 'đóng băng' },
  'misty':          { w: 'misty', ipa: '/ˈmɪsti/', vi: 'có sương mù' },
  'tropical':       { w: 'tropical', ipa: '/ˈtrɒpɪkl/', vi: 'nhiệt đới' },
  'warmth':         { w: 'warmth', ipa: '/wɔːmθ/', vi: 'sự ấm áp, hơi ấm' },
  'global':         { w: 'global', ipa: '/ˈɡləʊbl/', vi: 'toàn cầu (global warming = sự nóng lên toàn cầu)' },
  /* Reading Part 6 – A trip to Patagonia */
  'pumas':          { w: 'pumas', ipa: '/ˈpjuːməz/', vi: 'báo sư tử (puma)' },
  'portion':        { w: 'portion', ipa: '/ˈpɔːʃn/', vi: 'một phần (của vùng đất)' },
  'lavished':       { w: 'lavished', ipa: '/ˈlævɪʃt/', vi: '(be lavished with) được ban tặng rất nhiều' },
  'glaciers':       { w: 'glaciers', ipa: '/ˈɡlæsiəz/', vi: 'sông băng' },
  'snow-clad':      { w: 'snow-clad', ipa: '/ˈsnəʊ klæd/', vi: 'phủ đầy tuyết' },
  'intrepid':       { w: 'intrepid', ipa: '/ɪnˈtrepɪd/', vi: 'gan dạ, dũng cảm' },
  'tackle':         { w: 'tackle', ipa: '/ˈtækl/', vi: 'đương đầu, chinh phục (việc khó)' },
  'formidable':     { w: 'formidable', ipa: '/fəˈmɪdəbl/', vi: 'đáng gờm, rất khó' },
  'trek':           { w: 'trek', ipa: '/trek/', vi: 'chuyến đi bộ đường dài (vất vả)' },
  'scrambling':     { w: 'scrambling', ipa: '/ˈskræmblɪŋ/', vi: 'leo trèo (bằng cả tay chân)' },
  'leisurely':      { w: 'leisurely', ipa: '/ˈleʒəli/', vi: 'thong thả, nhàn nhã' },
  'chauffeur-driven': { w: 'chauffeur-driven', ipa: '/ˈʃəʊfə ˌdrɪvn/', vi: 'có tài xế riêng lái' },
  'cubs':           { w: 'cubs', ipa: '/kʌbz/', vi: 'con non (của báo, sư tử, gấu…)' },
  'spot':           { w: 'spot', ipa: '/spɒt/', vi: 'phát hiện, nhìn thấy' },
  'strolling':      { w: 'strolling', ipa: '/ˈstrəʊlɪŋ/', vi: 'đi dạo thong thả' },
  'startling':      { w: 'startling', ipa: '/ˈstɑːtlɪŋ/', vi: 'gây giật mình, đáng kinh ngạc' },
  'plains':         { w: 'plains', ipa: '/pleɪnz/', vi: 'đồng bằng' },
  'majestic':       { w: 'majestic', ipa: '/məˈdʒestɪk/', vi: 'hùng vĩ, oai vệ' },
  'birds of prey':  { w: 'birds of prey', ipa: '/ˌbɜːdz əv ˈpreɪ/', vi: 'chim săn mồi (đại bàng, chim ưng…)' },
  'roams':          { w: 'roams', ipa: '/rəʊmz/', vi: 'đi lang thang' },
  'sighting':       { w: 'sighting', ipa: '/ˈsaɪtɪŋ/', vi: 'lần nhìn thấy (con vật hiếm…)' },
  'vulnerable':     { w: 'vulnerable', ipa: '/ˈvʌlnərəbl/', vi: 'dễ bị tổn thương, yếu thế' },
  'wilderness':     { w: 'wilderness', ipa: '/ˈwɪldənəs/', vi: 'vùng hoang dã' },
  'hearty':         { w: 'hearty', ipa: '/ˈhɑːti/', vi: '(bữa ăn) thịnh soạn' },
  'hurtled':        { w: 'hurtled', ipa: '/ˈhɜːtld/', vi: 'lao vun vút' },
  'breakneck':      { w: 'breakneck', ipa: '/ˈbreɪknek/', vi: '(tốc độ) cực nhanh, chóng mặt' },
  'exhilarated':    { w: 'exhilarated', ipa: '/ɪɡˈzɪləreɪtɪd/', vi: 'phấn khích, sảng khoái' },
  'utterly':        { w: 'utterly', ipa: '/ˈʌtəli/', vi: 'hoàn toàn' },
  'grazing':        { w: 'grazing', ipa: '/ˈɡreɪzɪŋ/', vi: 'đang gặm cỏ' },
  'lookout point':  { w: 'lookout point', ipa: '/ˈlʊkaʊt pɔɪnt/', vi: 'điểm ngắm cảnh (trên cao)' },
  'gallop':         { w: 'gallop', ipa: '/ˈɡæləp/', vi: '(ngựa) phi nước đại' },
  'fleeting':       { w: 'fleeting', ipa: '/ˈfliːtɪŋ/', vi: 'thoáng qua, chốc lát' },
  'glimpse':        { w: 'glimpse', ipa: '/ɡlɪmps/', vi: 'cái nhìn thoáng qua' },
  'crag':           { w: 'crag', ipa: '/kræɡ/', vi: 'vách đá dốc đứng' },
  'boulder':        { w: 'boulder', ipa: '/ˈbəʊldə/', vi: 'tảng đá lớn' },
  'upright':        { w: 'upright', ipa: '/ˈʌpraɪt/', vi: 'thẳng người, đứng vững (không ngã)' },
  'bolt':           { w: 'bolt', ipa: '/bəʊlt/', vi: '(a bolt of …) một luồng (cảm xúc) bất ngờ' },
  'thunderclap':    { w: 'thunderclap', ipa: '/ˈθʌndəklæp/', vi: 'tiếng sấm nổ' },
  'avalanche':      { w: 'avalanche', ipa: '/ˈævəlɑːnʃ/', vi: 'tuyết lở' },
  'disturbance':    { w: 'disturbance', ipa: '/dɪˈstɜːbəns/', vi: 'sự quấy rầy, phá vỡ (sự yên tĩnh)' },
  'guarantees':     { w: 'guarantees', ipa: '/ˌɡærənˈtiːz/', vi: 'sự đảm bảo' },
  'apparently':     { w: 'apparently', ipa: '/əˈpærəntli/', vi: 'nghe nói là, hình như' },
  'rumours':        { w: 'rumours', ipa: '/ˈruːməz/', vi: 'tin đồn' },
  'plentiful':      { w: 'plentiful', ipa: '/ˈplentɪfl/', vi: 'nhiều, dồi dào' },

  /* Unit 2 – Past tenses */
  'coach':          { w: 'coach', ipa: '/kəʊtʃ/', vi: 'xe khách đường dài' },
  'revision':       { w: 'revision', ipa: '/rɪˈvɪʒn/', vi: 'việc ôn bài (trước kỳ thi)' },
  'queue':          { w: 'queue', ipa: '/kjuː/', vi: 'xếp hàng (chờ đến lượt)' },
  'autograph':      { w: 'autograph', ipa: '/ˈɔːtəɡrɑːf/', vi: 'chữ ký (của người nổi tiếng)' },
  'embarrass':      { w: 'embarrass', ipa: '/ɪmˈbærəs/', vi: 'làm ai ngượng, xấu hổ' },
  'worry':          { w: 'worry', ipa: '/ˈwʌri/', vi: 'lo lắng' },
  'diary':          { w: 'diary', ipa: '/ˈdaɪəri/', vi: 'nhật ký' },
  'application form': { w: 'application form', ipa: '/ˌæplɪˈkeɪʃn fɔːm/', vi: 'mẫu đơn đăng ký' },
  'receptionist':   { w: 'receptionist', ipa: '/rɪˈsepʃənɪst/', vi: 'nhân viên lễ tân' },
  'crash pc':       { w: 'crash', ipa: '/kræʃ/', vi: '(máy tính) bị treo, bị sập' },
  'depressed':      { w: 'depressed', ipa: '/dɪˈprest/', vi: 'chán nản, buồn bã' },
  'pay rise':       { w: 'pay rise', ipa: '/ˈpeɪ raɪz/', vi: 'sự tăng lương' },
  'independent':    { w: 'independent', ipa: '/ˌɪndɪˈpendənt/', vi: 'tự lập, không dựa vào người khác' },
  'ground floor':   { w: 'ground floor', ipa: '/ˌɡraʊnd ˈflɔː/', vi: 'tầng trệt' },
  'thieves':        { w: 'thieves', ipa: '/θiːvz/', vi: 'những kẻ trộm (số ít: thief)' },
  'break into':     { w: 'break into', ipa: '/ˌbreɪk ˈɪntuː/', vi: 'đột nhập (vào nhà, xe…)' },
  'tune':           { w: 'tune', ipa: '/tjuːn/', vi: 'giai điệu' },
  'hit songs':      { w: 'hit songs', ipa: '/ˈhɪt sɒŋz/', vi: 'những bài hát ăn khách' },
  'ancient':        { w: 'ancient', ipa: '/ˈeɪnʃənt/', vi: 'rất cũ, cổ' },
  'amazed':         { w: 'amazed', ipa: '/əˈmeɪzd/', vi: 'kinh ngạc, rất ngạc nhiên' },

  /* Unit 26 – Living a healthy life */
  'vitamins':       { w: 'vitamins', ipa: '/ˈvɪtəmɪnz/', vi: 'vitamin' },
  'protein':        { w: 'protein', ipa: '/ˈprəʊtiːn/', vi: 'chất đạm' },
  'fibre':          { w: 'fibre', ipa: '/ˈfaɪbə/', vi: 'chất xơ' },
  'carbohydrate':   { w: 'carbohydrate', ipa: '/ˌkɑːbəʊˈhaɪdreɪt/', vi: 'tinh bột, chất bột đường' },
  'calories':       { w: 'calories', ipa: '/ˈkæləriz/', vi: 'calo (năng lượng trong thức ăn)' },
  'lean meat':      { w: 'lean meat', ipa: '/ˌliːn ˈmiːt/', vi: 'thịt nạc' },
  'dairy products': { w: 'dairy products', ipa: '/ˈdeəri ˌprɒdʌkts/', vi: 'các sản phẩm từ sữa' },
  'junk food':      { w: 'junk food', ipa: '/ˈdʒʌŋk fuːd/', vi: 'đồ ăn nhanh / ăn vặt không lành mạnh' },
  'immune system':  { w: 'immune system', ipa: '/ɪˈmjuːn ˌsɪstəm/', vi: 'hệ miễn dịch' },
  'blister':        { w: 'blister', ipa: '/ˈblɪstə/', vi: 'vết phồng rộp (trên da)' },
  'sore throat':    { w: 'sore throat', ipa: '/ˌsɔː ˈθrəʊt/', vi: 'đau họng' },
  'stomach upset':  { w: 'stomach upset', ipa: '/ˈstʌmək ˌʌpset/', vi: 'đau bụng, rối loạn tiêu hoá' },
  'run down':       { w: 'run down', ipa: '/ˌrʌn ˈdaʊn/', vi: 'mệt mỏi, suy nhược' },
  'jet-lagged':     { w: 'jet-lagged', ipa: '/ˈdʒet læɡd/', vi: 'mệt vì lệch múi giờ (sau chuyến bay dài)' },
  'hay fever':      { w: 'hay fever', ipa: '/ˈheɪ fiːvə/', vi: 'dị ứng phấn hoa' },
  'casualty department': { w: 'casualty department', ipa: '/ˈkæʒuəlti dɪˌpɑːtmənt/', vi: 'phòng cấp cứu (bệnh viện)' },
  'stitches':       { w: 'stitches', ipa: '/ˈstɪtʃɪz/', vi: 'mũi khâu (vết thương)' },
  'scars':          { w: 'scars', ipa: '/skɑːz/', vi: 'sẹo' },
  'anaesthetic':    { w: 'anaesthetic', ipa: '/ˌænəsˈθetɪk/', vi: 'thuốc gây tê / gây mê' },
  'antihistamines': { w: 'antihistamines', ipa: '/ˌæntiˈhɪstəmiːnz/', vi: 'thuốc chống dị ứng' },
  'antibiotics':    { w: 'antibiotics', ipa: '/ˌæntibaɪˈɒtɪks/', vi: 'thuốc kháng sinh' },
  'prescription':   { w: 'prescription', ipa: '/prɪˈskrɪpʃn/', vi: 'đơn thuốc (bác sĩ kê)' },
  'recipe':         { w: 'recipe', ipa: '/ˈresəpi/', vi: 'công thức nấu ăn' },
  'pharmacy':       { w: 'pharmacy', ipa: '/ˈfɑːməsi/', vi: 'nhà thuốc' },
  'plaster':        { w: 'plaster', ipa: '/ˈplɑːstə/', vi: 'bó bột (khi gãy xương)' },
  'bandage':        { w: 'bandage', ipa: '/ˈbændɪdʒ/', vi: 'băng (vải quấn vết thương)' },
  'vaccination':    { w: 'vaccination', ipa: '/ˌvæksɪˈneɪʃn/', vi: 'sự tiêm phòng' },
  'scales':         { w: 'scales', ipa: '/skeɪlz/', vi: 'cái cân' },
  'symptoms':       { w: 'symptoms', ipa: '/ˈsɪmptəmz/', vi: 'triệu chứng (bệnh)' },
  'treatments':     { w: 'treatments', ipa: '/ˈtriːtmənts/', vi: 'cách điều trị' },
  'undercooked':    { w: 'undercooked', ipa: '/ˌʌndəˈkʊkt/', vi: 'chưa nấu chín kỹ' },
  'recovering':     { w: 'recovering', ipa: '/rɪˈkʌvərɪŋ/', vi: 'đang hồi phục (sau ốm)' },
  'cough':          { w: 'cough', ipa: '/kɒf/', vi: 'cơn ho, ho' },
  'ward':           { w: 'ward', ipa: '/wɔːd/', vi: 'khu / phòng bệnh (trong bệnh viện)' },
  'operating theatres': { w: 'operating theatres', ipa: '/ˈɒpəreɪtɪŋ ˌθɪətəz/', vi: 'phòng mổ' },
  'accommodation':  { w: 'accommodation', ipa: '/əˌkɒməˈdeɪʃn/', vi: 'chỗ ở' },
  'twist ankle':    { w: 'twist your ankle', ipa: '/ˌtwɪst jɔːr ˈæŋkl/', vi: 'trẹo mắt cá chân' },
  'compensate':     { w: 'compensate', ipa: '/ˈkɒmpenseɪt/', vi: 'bù đắp' },
  'substantial':    { w: 'substantial', ipa: '/səbˈstænʃl/', vi: 'nhiều, đáng kể' },
  'diet':           { w: 'diet', ipa: '/ˈdaɪət/', vi: 'chế độ ăn' },
  'balanced diet':  { w: 'balanced diet', ipa: '/ˌbælənst ˈdaɪət/', vi: 'chế độ ăn cân bằng' },
  'stress':         { w: 'stress', ipa: '/stres/', vi: 'căng thẳng' },
  'demanding':      { w: 'demanding', ipa: '/dɪˈmɑːndɪŋ/', vi: 'đòi hỏi nhiều, vất vả' },
  'consequently':   { w: 'consequently', ipa: '/ˈkɒnsɪkwəntli/', vi: 'vì vậy, do đó' },
  'escalators':     { w: 'escalators', ipa: '/ˈeskəleɪtəz/', vi: 'thang cuốn' },
  'muscles':        { w: 'muscles', ipa: '/ˈmʌslz/', vi: 'cơ bắp' },
  'cut down on':    { w: 'cut down on', ipa: '/ˌkʌt ˈdaʊn ɒn/', vi: 'cắt giảm (ăn / dùng ít hơn)' },
  'put on weight':  { w: 'put on weight', ipa: '/ˌpʊt ɒn ˈweɪt/', vi: 'tăng cân' },
  'come down with': { w: 'come down with', ipa: '/ˌkʌm ˈdaʊn wɪð/', vi: 'bị (ốm nhẹ, cảm…)' },
  'take up':        { w: 'take up', ipa: '/ˌteɪk ˈʌp/', vi: 'bắt đầu chơi / học (môn thể thao, sở thích)' },
  'keep to':        { w: 'keep to', ipa: '/ˈkiːp tuː/', vi: 'giữ đúng, tuân theo' },
  'live on':        { w: 'live on', ipa: '/ˈlɪv ɒn/', vi: 'chỉ ăn (một loại thức ăn) để sống' },
  'get round to':   { w: 'get round to', ipa: '/ˌɡet ˈraʊnd tuː/', vi: 'cuối cùng cũng làm (việc định làm)' },
  'go for':         { w: 'go for', ipa: '/ˈɡəʊ fɔː/', vi: 'đi (dạo / chạy…); chọn' },
  /* Unit 3 – Present perfect and past simple */
  'rainbow':        { w: 'rainbow', ipa: '/ˈreɪnbəʊ/', vi: 'cầu vồng' },
  'desert island':  { w: 'desert island', ipa: '/ˌdezət ˈaɪlənd/', vi: 'hoang đảo (đảo không người ở)' },
  'coaching':       { w: 'coaching', ipa: '/ˈkəʊtʃɪŋ/', vi: 'việc huấn luyện (thể thao)' },
  'invitation':     { w: 'invitation', ipa: '/ˌɪnvɪˈteɪʃn/', vi: 'lời mời, thiệp mời' },
  'patiently':      { w: 'patiently', ipa: '/ˈpeɪʃntli/', vi: 'một cách kiên nhẫn' },
  'turn':           { w: 'turn', ipa: '/tɜːn/', vi: 'lượt (It’s our turn = đến lượt chúng tôi)' },
  'get away with':  { w: 'get away with', ipa: '/ˌɡet əˈweɪ wɪð/', vi: 'làm gì đó mà vẫn ổn, không bị sao' },
  'expensive tastes': { w: 'expensive tastes', ipa: '/ɪkˈspensɪv teɪsts/', vi: 'thích những thứ đắt tiền' },
  'anticipate':     { w: 'anticipate', ipa: '/ænˈtɪsɪpeɪt/', vi: 'lường trước, đoán trước' },
  'swimsuits':      { w: 'swimsuits', ipa: '/ˈswɪmsuːts/', vi: 'đồ bơi' },
  'collar':         { w: 'collar', ipa: '/ˈkɒlə/', vi: 'cổ áo' },
  'fabric':         { w: 'fabric', ipa: '/ˈfæbrɪk/', vi: 'vải' },
  'compulsory':     { w: 'compulsory', ipa: '/kəmˈpʌlsəri/', vi: 'bắt buộc (theo luật)' },
  'helmet':         { w: 'helmet', ipa: '/ˈhelmɪt/', vi: 'mũ bảo hiểm' },
  'madness':        { w: 'madness', ipa: '/ˈmædnəs/', vi: 'sự điên rồ' },
  'a musical':      { w: 'musical', ipa: '/ˈmjuːzɪkl/', vi: 'vở nhạc kịch' },
  'stunning':       { w: 'stunning', ipa: '/ˈstʌnɪŋ/', vi: 'lộng lẫy, đẹp tuyệt vời' },
  'awards ceremonies': { w: 'awards ceremonies', ipa: '/əˈwɔːdz ˈserəməniz/', vi: 'lễ trao giải' },
  'structured':     { w: 'structured', ipa: '/ˈstrʌktʃəd/', vi: 'có kế hoạch, sắp xếp rõ ràng' },
  'hopeless':       { w: 'hopeless', ipa: '/ˈhəʊpləs/', vi: 'rất dở (hopeless at sth = rất kém việc gì)' },
  'publicist':      { w: 'publicist', ipa: '/ˈpʌblɪsɪst/', vi: 'người lo quảng bá, truyền thông cho ai' },
  'advert':         { w: 'advert', ipa: '/ˈædvɜːt/', vi: 'quảng cáo' },
  'charity':        { w: 'charity', ipa: '/ˈtʃærəti/', vi: 'tổ chức từ thiện' },
  'raise money':    { w: 'raise money', ipa: '/ˌreɪz ˈmʌni/', vi: 'quyên góp, gây quỹ' },
  'stylish':        { w: 'stylish', ipa: '/ˈstaɪlɪʃ/', vi: 'sành điệu, hợp thời trang' },
  'conscious':      { w: 'conscious', ipa: '/ˈkɒnʃəs/', vi: 'để ý, bận tâm (conscious of = để ý tới)' },
  'horrendously':   { w: 'horrendously', ipa: '/həˈrendəsli/', vi: 'cực kỳ, khủng khiếp' },
  'put off':        { w: 'put off', ipa: '/ˌpʊt ˈɒf/', vi: 'làm ai mất hứng, khiến ai không thích' },
  'self-promotion': { w: 'self-promotion', ipa: '/ˌself prəˈməʊʃn/', vi: 'tự quảng bá bản thân' },
  'out of character': { w: 'out of character', ipa: '/ˌaʊt əv ˈkærəktə/', vi: 'khác hẳn tính cách thường ngày' },
  'line of business': { w: 'line of business', ipa: '/ˌlaɪn əv ˈbɪznəs/', vi: 'ngành nghề kinh doanh' },
  /* Unit 27 – Sound waves */
  'choir':          { w: 'choir', ipa: '/ˈkwaɪə/', vi: 'dàn hợp xướng' },
  'composer':       { w: 'composer', ipa: '/kəmˈpəʊzə/', vi: 'nhà soạn nhạc' },
  'conductor':      { w: 'conductor', ipa: '/kənˈdʌktə/', vi: 'nhạc trưởng' },
  'orchestra':      { w: 'orchestra', ipa: '/ˈɔːkɪstrə/', vi: 'dàn nhạc' },
  'lyrics':         { w: 'lyrics', ipa: '/ˈlɪrɪks/', vi: 'lời bài hát' },
  'rhythm':         { w: 'rhythm', ipa: '/ˈrɪðəm/', vi: 'nhịp điệu' },
  'beat':           { w: 'beat', ipa: '/biːt/', vi: 'nhịp, phách (của bản nhạc)' },
  'album':          { w: 'album', ipa: '/ˈælbəm/', vi: 'album (tập hợp các bài hát)' },
  'tracks (songs)': { w: 'tracks', ipa: '/træks/', vi: 'các bài hát (trong một album)' },
  'cover version':  { w: 'cover version', ipa: '/ˈkʌvə ˌvɜːʃn/', vi: 'bản cover (hát lại bài của người khác)' },
  'harmonies':      { w: 'harmonies', ipa: '/ˈhɑːməniz/', vi: 'hoà âm, các bè hát hoà cùng nhau' },
  'catchy':         { w: 'catchy', ipa: '/ˈkætʃi/', vi: '(giai điệu) bắt tai, dễ nhớ' },
  'sing in tune':   { w: 'sing in tune', ipa: '/ˌsɪŋ ɪn ˈtjuːn/', vi: 'hát đúng tông, đúng giai điệu' },
  'legendary':      { w: 'legendary', ipa: '/ˈledʒəndri/', vi: 'huyền thoại, lừng danh' },
  'arrangements':   { w: 'arrangements', ipa: '/əˈreɪndʒmənts/', vi: 'bản phối (cách phối lại bài nhạc)' },
  'repertoire':     { w: 'repertoire', ipa: '/ˈrepətwɑː/', vi: 'các tiết mục (ca sĩ / ban nhạc có thể biểu diễn)' },
  'inspiration':    { w: 'inspiration', ipa: '/ˌɪnspəˈreɪʃn/', vi: 'nguồn cảm hứng' },
  'chamber songs':  { w: 'chamber songs', ipa: '/ˈtʃeɪmbə sɒŋz/', vi: 'ca khúc thính phòng' },
  'exquisitely':    { w: 'exquisitely', ipa: '/ɪkˈskwɪzɪtli/', vi: 'một cách tinh tế, tuyệt đẹp' },
  'bang':           { w: 'bang', ipa: '/bæŋ/', vi: 'tiếng nổ / tiếng đập mạnh' },
  'bark':           { w: 'bark', ipa: '/bɑːk/', vi: '(chó) sủa; tiếng sủa' },
  'smash':          { w: 'smash', ipa: '/smæʃ/', vi: 'vỡ tan tành; tiếng vỡ loảng xoảng' },
  'sneeze':         { w: 'sneeze', ipa: '/sniːz/', vi: 'hắt hơi' },
  'snore':          { w: 'snore', ipa: '/snɔː/', vi: 'ngáy (khi ngủ)' },
  'splash':         { w: 'splash', ipa: '/splæʃ/', vi: 'tiếng nước bắn tung toé' },
  'cracks':         { w: 'cracks', ipa: '/kræks/', vi: 'khe nứt, kẽ hở' },
  'slammed':        { w: 'slammed', ipa: '/slæmd/', vi: 'đóng sầm (cửa)' },
  'vase':           { w: 'vase', ipa: '/vɑːz/', vi: 'bình hoa, lọ hoa' },
  'pond':           { w: 'pond', ipa: '/pɒnd/', vi: 'cái ao' },
  'self-discipline': { w: 'self-discipline', ipa: '/ˌselfˈdɪsəplɪn/', vi: 'tính kỷ luật tự giác' },
  'devote':         { w: 'devote', ipa: '/dɪˈvəʊt/', vi: 'dành (thời gian, công sức) cho' },
  'reliable':       { w: 'reliable', ipa: '/rɪˈlaɪəbl/', vi: 'đáng tin cậy' },
  'excel':          { w: 'excel', ipa: '/ɪkˈsel/', vi: 'giỏi, xuất sắc (excel in sth)' },
  'capable':        { w: 'capable', ipa: '/ˈkeɪpəbl/', vi: 'có năng lực, giỏi' },
  /* ---- tuần 4: Grammar Unit 4 (Past perfect) ---- */
  'ceiling':        { w: 'ceiling', ipa: '/ˈsiːlɪŋ/', vi: 'trần nhà' },
  'tease':          { w: 'tease', ipa: '/tiːz/', vi: 'trêu chọc' },
  'odd socks':      { w: 'odd socks', ipa: '/ˌɒd ˈsɒks/', vi: 'tất lệch đôi (hai chiếc khác nhau)' },
  'faint':          { w: 'faint', ipa: '/feɪnt/', vi: 'ngất xỉu' },
  'held up':        { w: 'held up', ipa: '/ˌheld ˈʌp/', vi: 'bị kẹt, bị chậm trễ (be held up)' },
  'traffic jam':    { w: 'traffic jam', ipa: '/ˈtræfɪk dʒæm/', vi: 'kẹt xe, tắc đường' },
  'carpentry':      { w: 'carpentry', ipa: '/ˈkɑːpəntri/', vi: 'nghề mộc, việc đóng đồ gỗ' },
  'cupboard':       { w: 'cupboard', ipa: '/ˈkʌbəd/', vi: 'cái tủ (có cửa, để đồ)' },
  'thief':          { w: 'thief', ipa: '/θiːf/', vi: 'kẻ trộm' },
  'qualified':      { w: 'qualified', ipa: '/ˈkwɒlɪfaɪd/', vi: 'tốt nghiệp, có bằng (qualify as a doctor)' },
  'exhausted':      { w: 'exhausted', ipa: '/ɪɡˈzɔːstɪd/', vi: 'kiệt sức, mệt lả' },
  'booking':        { w: 'booking', ipa: '/ˈbʊkɪŋ/', vi: 'lượt đặt (vé, chỗ, buổi diễn)' },
  'suburban':       { w: 'suburban', ipa: '/səˈbɜːbən/', vi: 'thuộc vùng ngoại ô' },
  'successive':     { w: 'successive', ipa: '/səkˈsesɪv/', vi: 'kế tiếp nhau, lần lượt' },
  'detached':       { w: 'detached', ipa: '/dɪˈtætʃt/', vi: '(nhà) riêng biệt, không chung tường' },
  'driveway':       { w: 'driveway', ipa: '/ˈdraɪvweɪ/', vi: 'lối xe chạy từ đường vào nhà' },
  'hedge':          { w: 'hedge', ipa: '/hedʒ/', vi: 'hàng rào cây xanh' },
  'debt-collectors': { w: 'debt-collectors', ipa: '/ˈdet kəˌlektəz/', vi: 'người đi đòi nợ' },
  'deserted':       { w: 'deserted', ipa: '/dɪˈzɜːtɪd/', vi: 'vắng tanh, không có người' },
  'mindful':        { w: 'mindful', ipa: '/ˈmaɪndfl/', vi: 'nhớ tới, để ý tới (mindful of sth)' },
  'circular':       { w: 'circular', ipa: '/ˈsɜːkjələ/', vi: 'tờ thông báo gửi tới nhiều nhà' },
  'sceptical':      { w: 'sceptical', ipa: '/ˈskeptɪkl/', vi: 'hoài nghi, không tin hẳn' },
  'genuine':        { w: 'genuine', ipa: '/ˈdʒenjuɪn/', vi: 'thật, chính hiệu (không giả)' },
  'manhole cover':  { w: 'manhole cover', ipa: '/ˈmænhəʊl ˌkʌvə/', vi: 'nắp cống, nắp hố ga' },
  'ajar':           { w: 'ajar', ipa: '/əˈdʒɑː/', vi: '(cửa) khép hờ, hé mở' },
  'scattered':      { w: 'scattered', ipa: '/ˈskætəd/', vi: 'vương vãi, rải rác khắp nơi' },
  /* ---- tuần 4: Vocabulary Unit 28 (Highs and lows – Feelings) ---- */
  'ashamed':        { w: 'ashamed', ipa: '/əˈʃeɪmd/', vi: 'xấu hổ (vì việc mình làm sai)' },
  'confident':      { w: 'confident', ipa: '/ˈkɒnfɪdənt/', vi: 'tự tin' },
  'disappointed':   { w: 'disappointed', ipa: '/ˌdɪsəˈpɔɪntɪd/', vi: 'thất vọng' },
  'embarrassed':    { w: 'embarrassed', ipa: '/ɪmˈbærəst/', vi: 'ngượng, bối rối, quê' },
  'guilty':         { w: 'guilty', ipa: '/ˈɡɪlti/', vi: 'cảm thấy có lỗi, áy náy' },
  'jealous':        { w: 'jealous', ipa: '/ˈdʒeləs/', vi: 'ghen tị' },
  'proud':          { w: 'proud', ipa: '/praʊd/', vi: 'tự hào' },
  'upset':          { w: 'upset', ipa: '/ʌpˈset/', vi: 'buồn, khó chịu (vì chuyện không hay)' },
  'relieved':       { w: 'relieved', ipa: '/rɪˈliːvd/', vi: 'nhẹ nhõm, thở phào' },
  'annoyed':        { w: 'annoyed', ipa: '/əˈnɔɪd/', vi: 'bực mình, khó chịu' },
  'fed up':         { w: 'fed up', ipa: '/ˌfed ˈʌp/', vi: 'chán ngán, ngán ngẩm' },
  'glad':           { w: 'glad', ipa: '/ɡlæd/', vi: 'vui, mừng' },
  'scared':         { w: 'scared', ipa: '/skeəd/', vi: 'sợ' },
  'anxious':        { w: 'anxious', ipa: '/ˈæŋkʃəs/', vi: 'lo lắng, bồn chồn' },
  'astonished':     { w: 'astonished', ipa: '/əˈstɒnɪʃt/', vi: 'vô cùng kinh ngạc' },
  'furious':        { w: 'furious', ipa: '/ˈfjʊəriəs/', vi: 'giận dữ, điên tiết' },
  'miserable':      { w: 'miserable', ipa: '/ˈmɪzrəbl/', vi: 'khổ sở, buồn thảm' },
  'terrified':      { w: 'terrified', ipa: '/ˈterɪfaɪd/', vi: 'sợ hãi tột độ, khiếp sợ' },
  'delighted':      { w: 'delighted', ipa: '/dɪˈlaɪtɪd/', vi: 'rất vui mừng, hài lòng' },
  'concerned':      { w: 'concerned', ipa: '/kənˈsɜːnd/', vi: 'lo ngại, băn khoăn' },
  'sports coach':   { w: 'coach', ipa: '/kəʊtʃ/', vi: 'huấn luyện viên' },
  'theme park':     { w: 'theme park', ipa: '/ˈθiːm pɑːk/', vi: 'công viên giải trí (có trò chơi cảm giác mạnh)' },
  'persuade':       { w: 'persuade', ipa: '/pəˈsweɪd/', vi: 'thuyết phục' },
  'consult':        { w: 'consult', ipa: '/kənˈsʌlt/', vi: 'hỏi ý kiến (ai đó)' },
  'dissatisfied':   { w: 'dissatisfied', ipa: '/dɪsˈsætɪsfaɪd/', vi: 'không hài lòng' },
  'a lift':         { w: 'a lift', ipa: '/ə lɪft/', vi: 'đi nhờ xe (give sb a lift)' },
  'deadlines':      { w: 'deadlines', ipa: '/ˈdedlaɪnz/', vi: 'hạn chót (nộp, hoàn thành việc)' },
  'lose your temper': { w: 'lose your temper', ipa: '/luːz jɔː ˈtempə/', vi: 'nổi nóng, mất bình tĩnh' },
  'distracted':     { w: 'distracted', ipa: '/dɪˈstræktɪd/', vi: 'mất tập trung, đầu óc để đâu đâu' },
  'publicity':      { w: 'publicity', ipa: '/pʌbˈlɪsəti/', vi: 'quảng bá (cho phim, sản phẩm…)' },
  /* ---- tuần 5: Grammar Unit 5 (Future 1) ---- */
  'conference':     { w: 'conference', ipa: '/ˈkɒnfərəns/', vi: 'hội nghị, hội thảo' },
  'youth hostel':   { w: 'youth hostel', ipa: '/ˈjuːθ hɒstl/', vi: 'nhà nghỉ giá rẻ cho thanh niên, khách du lịch' },
  'enquiries':      { w: 'enquiries', ipa: '/ɪnˈkwaɪəriz/', vi: 'câu hỏi, yêu cầu thông tin' },
  'ladder':         { w: 'ladder', ipa: '/ˈlædə/', vi: 'cái thang' },
  'purse':          { w: 'purse', ipa: '/pɜːs/', vi: 'ví tiền (thường của nữ)' },
  'ferry':          { w: 'ferry', ipa: '/ˈferi/', vi: 'phà, tàu chở khách qua sông / biển' },
  'field trip':     { w: 'field trip', ipa: '/ˈfiːld trɪp/', vi: 'chuyến đi thực tế (học ngoài lớp)' },
  'tutor':          { w: 'tutor', ipa: '/ˈtjuːtə/', vi: 'giảng viên hướng dẫn, gia sư' },
  'rural':          { w: 'rural', ipa: '/ˈrʊərəl/', vi: 'thuộc nông thôn' },
  'remote':         { w: 'remote', ipa: '/rɪˈməʊt/', vi: 'xa xôi, hẻo lánh' },
  'cliff':          { w: 'cliff', ipa: '/klɪf/', vi: 'vách đá (dốc đứng, thường ven biển)' },
  'repellent':      { w: 'repellent', ipa: '/rɪˈpelənt/', vi: 'thuốc xua côn trùng (insect repellent)' },
  'accommodation':  { w: 'accommodation', ipa: '/əˌkɒməˈdeɪʃn/', vi: 'chỗ ở' },
  'concentrate':    { w: 'concentrate', ipa: '/ˈkɒnsntreɪt/', vi: 'tập trung (vào việc gì)' },
  /* ---- tuần 5: Vocabulary Unit 29 (Looking back – the past, time) ---- */
  'historian':      { w: 'historian', ipa: '/hɪˈstɔːriən/', vi: 'nhà sử học' },
  'archaeology':    { w: 'archaeology', ipa: '/ˌɑːkiˈɒlədʒi/', vi: 'khảo cổ học' },
  'archaeological': { w: 'archaeological', ipa: '/ˌɑːkiəˈlɒdʒɪkl/', vi: 'thuộc khảo cổ học' },
  'archaeologist':  { w: 'archaeologist', ipa: '/ˌɑːkiˈɒlədʒɪst/', vi: 'nhà khảo cổ học' },
  'prehistoric':    { w: 'prehistoric', ipa: '/ˌpriːhɪˈstɒrɪk/', vi: 'thời tiền sử (trước khi có chữ viết)' },
  'prehistory':     { w: 'prehistory', ipa: '/ˌpriːˈhɪstri/', vi: 'thời tiền sử' },
  'civilisation':   { w: 'civilisation', ipa: '/ˌsɪvəlaɪˈzeɪʃn/', vi: 'nền văn minh' },
  'invade':         { w: 'invade', ipa: '/ɪnˈveɪd/', vi: 'xâm lược' },
  'invasion':       { w: 'invasion', ipa: '/ɪnˈveɪʒn/', vi: 'cuộc xâm lược' },
  'survive':        { w: 'survive', ipa: '/səˈvaɪv/', vi: 'sống sót, tồn tại' },
  'survival':       { w: 'survival', ipa: '/səˈvaɪvl/', vi: 'sự sống còn, sự tồn tại' },
  'evidence':       { w: 'evidence', ipa: '/ˈevɪdəns/', vi: 'bằng chứng' },
  'monument':       { w: 'monument', ipa: '/ˈmɒnjumənt/', vi: 'đài tưởng niệm, công trình cổ' },
  'records':        { w: 'records', ipa: '/ˈrekɔːdz/', vi: 'ghi chép, tài liệu lưu lại' },
  'population':     { w: 'population', ipa: '/ˌpɒpjuˈleɪʃn/', vi: 'dân số; toàn bộ người dân một vùng' },
  'inhabitants':    { w: 'inhabitants', ipa: '/ɪnˈhæbɪtənts/', vi: 'cư dân, người sống ở một nơi' },
  'tribes':         { w: 'tribes', ipa: '/traɪbz/', vi: 'bộ lạc' },
  'ancestors':      { w: 'ancestors', ipa: '/ˈænsestəz/', vi: 'tổ tiên' },
  'settle down':    { w: 'settle down', ipa: '/ˌsetl ˈdaʊn/', vi: 'định cư, ổn định một chỗ' },
  'beliefs':        { w: 'beliefs', ipa: '/bɪˈliːfs/', vi: 'niềm tin, tín ngưỡng' },
  'historic':       { w: 'historic', ipa: '/hɪˈstɒrɪk/', vi: 'mang tính lịch sử, quan trọng (a historic day)' },
  'historical':     { w: 'historical', ipa: '/hɪˈstɒrɪkl/', vi: 'thuộc về lịch sử, về quá khứ (a historical novel)' },
  'in no time':     { w: 'in no time', ipa: '/ɪn ˈnəʊ taɪm/', vi: 'rất nhanh, ngay thôi' },
  'from time to time': { w: 'from time to time', ipa: '/frəm ˌtaɪm tə ˈtaɪm/', vi: 'thỉnh thoảng' },
  'kill time':      { w: 'kill time', ipa: '/ˌkɪl ˈtaɪm/', vi: 'giết thời gian (làm gì đó trong lúc chờ)' },
  'take your time': { w: 'take your time', ipa: '/ˌteɪk jɔː ˈtaɪm/', vi: 'cứ từ từ, không cần vội' },
  'cave paintings': { w: 'cave paintings', ipa: '/ˈkeɪv ˌpeɪntɪŋz/', vi: 'tranh vẽ trong hang động' },
  'border':         { w: 'border', ipa: '/ˈbɔːdə/', vi: 'biên giới' },
  'precise':        { w: 'precise', ipa: '/prɪˈsaɪs/', vi: 'chính xác' },
  'gathering':      { w: 'gathering', ipa: '/ˈɡæðərɪŋ/', vi: 'hái lượm, thu gom' },
  'crops':          { w: 'crops', ipa: '/krɒps/', vi: 'cây trồng, mùa màng' },
  'sophisticated':  { w: 'sophisticated', ipa: '/səˈfɪstɪkeɪtɪd/', vi: 'phức tạp, tinh vi, phát triển cao' },
  'orally':         { w: 'orally', ipa: '/ˈɔːrəli/', vi: 'bằng lời nói, truyền miệng' },
  'trace':          { w: 'trace', ipa: '/treɪs/', vi: 'dấu vết' },
  'generations':    { w: 'generations', ipa: '/ˌdʒenəˈreɪʃnz/', vi: 'thế hệ' },
  'accounts':       { w: 'accounts', ipa: '/əˈkaʊnts/', vi: 'bản tường thuật, ghi chép về sự việc' },
  'administration': { w: 'administration', ipa: '/ədˌmɪnɪˈstreɪʃn/', vi: 'bộ máy cai trị, chính quyền' },
};

/* ---------- BÀI HỌC THEO TUẦN ---------- */
const LESSONS = {
  /* ===================== TUẦN 1 – Grammar Unit 1 ===================== */
  1: [{
    kind: 'Grammar', icon: '📘', code: 'Unit 1', title: 'Present tenses',
    // Bài Grammar: có ô New words để HỌC KĨ (copy: false = không bắt chép vở)
    copy: false,
    newWords: ['mend', 'odd', 'rude', 'manners', 'bad-tempered', 'in public', 'portions', 'scenery', 'behave', 'manner',
      'strangers', 'venue', 'rehearse', 'performers', 'appreciate', 'portable'],
    grammarImg: 'u1-grammar',
    // Ô Grammar: tóm tắt thật ngắn, ví dụ KHÔNG trùng với câu / động từ trong bài tập
    grammar: `
      <h4>1. Hiện tại đơn: V / V-s</h4>
      <ul>
        <li>Thói quen, việc lặp lại (<i>every week, usually, never</i>): <i>My cousin <b>plays</b> tennis on Sundays.</i></li>
        <li>Sự thật, tình huống lâu dài: <i>Water <b>boils</b> at 100°C. Tom <b>works</b> in a hospital.</i></li>
      </ul>
      <h4>2. Hiện tại tiếp diễn: am / is / are + V-ing</h4>
      <ul>
        <li>Đang xảy ra lúc nói: <i>Look! It<b>’s snowing</b>.</i></li>
        <li>Tạm thời, quanh thời điểm hiện tại (<i>this week, at the moment</i>): <i>I<b>’m reading</b> a great book at the moment.</i></li>
        <li>Đang thay đổi dần: <i>The city <b>is growing</b> fast.</i></li>
        <li><b>always</b> + V-ing = phàn nàn, chê: <i>He<b>’s always losing</b> his keys!</i></li>
      </ul>
      <h4>3. Động từ trạng thái: thường KHÔNG dùng -ing</h4>
      <ul>
        <li>Suy nghĩ: <i>believe, understand, remember, suppose…</i> · Cảm xúc: <i>hate, prefer, want, wish…</i></li>
        <li>Sở hữu: <i>own, belong, possess…</i> · Giác quan: <i>hear, taste…</i> · Khác: <i>contain, matter, weigh, deserve…</i></li>
        <li><i>I <b>believe</b> you.</i> (không nói <s>I’m believing</s>)</li>
      </ul>
      <h4>4. Ngoại lệ: lúc đó là HÀNH ĐỘNG → dùng -ing được</h4>
      <ul>
        <li><b>think about / of</b> = đang suy nghĩ: <i>I<b>’m thinking of</b> buying a bike.</i> (khác: <i>I think</i> = tôi cho rằng)</li>
        <li><b>have</b> không mang nghĩa sở hữu: <i>We<b>’re having</b> a party.</i></li>
        <li><b>taste</b> = đang nếm: <i>The chef <b>is tasting</b> the soup.</i> (khác: <i>The soup <b>tastes</b> salty.</i>)</li>
        <li><b>be</b> + -ing = cư xử khác thường, tạm thời: <i>You<b>’re being</b> very lazy today!</i></li>
      </ul>`,
    ex: [
      /* Bài 1 (Grammar ex 1) – chọn câu đúng */
      { id: 'g1', type: 'list', stack: true,
        title: 'Choose the correct sentence',
        how: 'Tap the correct sentence in each pair.',
        examples: [ '((a. My brother lives with us until he can find a flat of his own./*b. My brother is living with us until he can find a flat of his own.))' ],
        items: [
          { t: '((*a. Megan goes to Hong Kong every January./b. Megan’s going to Hong Kong every January.))', h: '“every January” = việc lặp lại đều đặn mỗi năm.' },
          { t: '((*a. I don’t have enough money for a long holiday this year./b. I’m not having enough money for a long holiday this year.))', h: '“have” ở đây có nghĩa là sở hữu (có tiền). Xem mục 3 và 4 trong ô Grammar.' },
          { t: '((*a. Everyone needs a break from work sometimes./b. Everyone is needing a break from work sometimes.))', h: '“need” thuộc nhóm động từ nào? Xem mục 3 trong ô Grammar.' },
          { t: '((a. What {{period}} of history do you study this term?/*b. What period of history are you studying this term?))', h: '“this term” = học kỳ này: việc tạm thời, quanh thời điểm hiện tại.' },
          { t: '((a. The team manager looks {{bad-tempered}} {{in public}}, but he’s always being very kind to young players./*b. The team manager looks bad-tempered in public, but he’s always very kind to young players.))', h: 'Câu nói về tính cách vốn có của ông ấy, không phải cách cư xử tạm thời. Không có ý phàn nàn.' },
        ] },

      /* Bài 2 (Grammar ex 2) – chia động từ */
      { id: 'g2', type: 'list',
        title: 'Present simple or present continuous?',
        how: 'Complete the sentences with the present simple or present continuous form of the verbs in brackets.',
        examples: [ 'My father [[knows]] (know) all about {{mend|mending}} cars, but nothing about bicycles.' ],
        items: [
          { t: 'This {{pie}} [[smells]] (smell) a bit {{odd}}. What’s in it?', h: '“smell” ở đây = có mùi (tính chất của cái bánh), không phải hành động ngửi.' },
          { t: 'I [[like]] (like) the jacket of this {{suit}}, but unfortunately the trousers [[don’t fit|do not fit]] (not fit) me any more.',
            h: ['Sở thích, cảm xúc: xem mục 3 trong ô Grammar.', '“fit” (vừa vặn) là động từ trạng thái. Chủ ngữ “the trousers” là số nhiều; câu phủ định.'] },
          { t: 'You’re very quiet this evening. What [[are you thinking]] (you / think) about?', h: '“think about” ở đây = đang suy nghĩ trong đầu ngay lúc này. Nhớ trật tự câu hỏi.' },
          { t: 'Who [[is]] (be) that man? Why [[is your sister being]] (your sister / be) so {{rude}} to him? She [[has]] (have) such beautiful {{manners}} normally.',
            h: ['Hỏi người đó là ai: “be” bình thường dùng thì đơn.', 'Cách cư xử tạm thời, khác với bình thường (normally). Xem mục 4 trong ô Grammar. Nhớ trật tự câu hỏi.', '“have” = có, sở hữu (cách cư xử đẹp). Chủ ngữ “she”.'] },
        ] },

      /* Bài 3 (Grammar ex 4) – email, 19 chỗ trống */
      { id: 'g4', type: 'text', side: true, ai: 'u1-roadtrip',
        title: 'An email from the USA',
        how: 'Complete the email with the present simple or present continuous form of the verbs in the box.',
        box: ['{{behave}}', 'come', 'cost', 'eat', 'enjoy', 'feel', '~go', 'have', 'like', 'love', 'pay', '{{realise}}', 'say', 'seem', '{{serve}}', 'show', 'smile', 'stay', 'take', 'visit'],
        paras: [
          { t: 'Dear Stephanie,' },
          { t: 'How are you? We’re fine. Our trip round the States <span class="exv">is going</span> well and we [[’re enjoying|are enjoying]] ourselves a lot. One good surprise is that things [[cost]] less here than back home. For example, this weekend we [[’re staying|are staying]] in a {{motel}} beside a lake and we [[’re paying|are paying]] only $65 per night for a room with a beautiful view.',
            h: ['Chuyến đi đang diễn ra (tạm thời).', 'Sự thật chung về giá cả ở đây.', '“this weekend”: việc tạm thời, đang diễn ra.', 'Việc tạm thời trong chuyến đi này.'] },
          { t: 'The only thing we [[don’t like|do not like]] (not) much is the food. Restaurants [[serve]] dinner rather early. We [[never eat]] (never) at six o’clock at home so we [[don’t feel|do not feel]] (not) hungry then and American {{portions}} [[seem]] very big to us. Apart from that, we [[’re having|are having]] a wonderful time. We [[’re visiting|are visiting]] lots of interesting little towns and we absolutely [[love]] the {{scenery}}.',
            h: ['Sở thích → động từ trạng thái. Câu phủ định.', 'Thói quen chung của các nhà hàng ở đây.', 'Thói quen ở nhà. Nhớ vị trí của “never”.', 'Cảm giác thường có vào giờ đó (thói quen chung). Câu phủ định.', 'Động từ trạng thái (mục 3 trong ô Grammar).', '“have a wonderful time” không mang nghĩa sở hữu. Xem mục 4.', 'Việc đang làm trong chuyến đi (tạm thời).', 'Cảm xúc → động từ trạng thái.'] },
          { t: 'People here [[behave]] in a very friendly {{manner}} towards {{strangers}}. All the shop assistants [[smile]] at us, and everyone [[says]] ‘Have a nice day!’ At home, the TV [[is always showing|’s always showing|always shows]] (always) us bad news stories about the States, but in fact, when you [[come]] here, you [[realise|realize]] it’s a really great place.',
            h: ['Sự thật chung về người dân ở đây.', 'Thói quen chung.', 'Chủ ngữ “everyone” là số ít.', '“always” + ý chê, phàn nàn: xem mục 2 trong ô Grammar.', 'Mệnh đề “when” nói về sự thật chung.', '“realise” = nhận ra (suy nghĩ) → động từ trạng thái.'] },
          { t: 'We [[’re taking|are taking]] lots of photos to show you.', h: 'Việc đang làm trong chuyến đi (tạm thời).' },
          { t: 'Much love,<br>Mick and Mary' },
        ] },

      /* Bài 4 – Listening Part 4 (không lấy Grammar focus task) */
      { id: 'lis4', type: 'list', stack: true, track: 'u1-listening', ai: 'u1-sound-engineer',
        title: 'Listening Part 4: a sound engineer',
        how: 'You will hear an interview with Martin Holloway, a {{sound engineer}}. Choose the best answer (A, B or C).',
        items: [
          { t: 'The mistake people make about sound engineers is to think that ((A. they spend most of their time working indoors./*B. their job is the same as that of a {{disc jockey}}./C. they are responsible for the quality of the music.))',
            h: 'Nghe đoạn đầu, khi Martin nói người ta hay gọi nhầm anh ấy là gì.' },
          { t: 'What does Martin say helped him to begin earning money? ((A. the course he did/B. some of the bands he played in/*C. some people he met))',
            h: 'Nghe đoạn Martin kể thời học đại học. Chú ý chỗ có “paid work”.' },
          { t: 'Martin first gets involved in a project ((*A. as soon as the band is booked./B. when he visits the {{venue}}./C. while the band is {{rehearse|rehearsing}}.))',
            h: 'Nghe đoạn “when does a project begin”. Chú ý câu “But it all begins before that…”.' },
          { t: 'What does Martin often find during a show? ((A. There are problems with the {{equipment}}./*B. Very little goes wrong for him./C. The {{performers}} don’t communicate with him.))',
            h: 'Nghe đoạn “during a show”: nếu chuẩn bị kỹ thì trong buổi diễn anh ấy có nhiều việc phải làm không?' },
          { t: 'What change in equipment has Martin {{appreciate|appreciated}} the most over the years? ((*A. It is more {{portable}}./B. The sound quality is better./C. It is less expensive.))',
            h: 'Martin nói đến 3 thay đổi, nhưng chỉ 1 cái “helped me enormously”.' },
          { t: 'According to Martin, what is the most important {{quality}} in a sound engineer? ((A. some musical ability/*B. good communication skills/C. {{practical}} technical knowledge))',
            h: 'Nghe đoạn “I’m always telling people…”: điều gì là “crucial”?' },
          { t: 'What does Martin find most difficult about his job? ((A. working in difficult environments/B. being away for periods of time/*C. waiting for things to happen))',
            h: 'Nghe đoạn cuối: Martin nói mình “not a very patient person”…' },
        ] },

    ],
  }, {
  /* ===================== TUẦN 1 · bài 2 – Vocabulary Unit 25 ===================== */
    kind: 'Vocabulary', icon: '🌍', code: 'Unit 25', title: 'Earth, sea and sky',
    // Ô chép vở: CHỈ từ thuộc nội dung chính của bài (địa lý, phong cảnh, khí hậu, thời tiết).
    // Từ khó khác trong bài chỉ highlight. newWordsAfter = từ chính là đáp án → chỉ hiện sau khi nộp xong.
    // ~20 từ chính: 13 hiện sẵn + 7 hiện sau khi nộp xong (là đáp án)
    newWords: ['peaks', 'slopes', 'valleys', 'streams', 'springs', 'orchards', 'vegetation', 'landscape', 'shallow', 'winding',
      'cultivated', 'mountainous', 'steep'],
    newWordsAfter: ['trunks', 'roots', 'branches', 'soil', 'frozen', 'misty', 'tropical'],
    wordsImg: 'u25-landscape',
    ex: [
      /* Bài 1 (Unit 25 – 1.2) – Manali */
      { id: 'v12', type: 'text', drag: true, img: 'u25-manali.jpg',
        only: ['bank', 'orchards', 'pine', 'slopes', 'springs', 'streams', 'tracks', 'valleys', 'vegetation'],
        title: 'Manali, India',
        how: 'Complete the description with the words in the box.',
        box: ['{{bank}}', '{{orchards}}', '~peaks', '{{pine}}', '{{slopes}}', '{{springs}}', '{{streams}}', '{{tracks}}', '{{valleys}}', '{{vegetation}}'],
        paras: [
          { t: 'Manali is {{surrounded}} by {{towering}} {{snow-capped}} mountain <span class="exv">peaks</span> and {{dense}} forests of [[pine]] trees. {{shallow|Shallow}} [[streams]] of clear mountain water flow into the Beas River. Around the town the {{landscape}} is {{breathtaking}}. The [[vegetation]] which covers the {{gentle}} wooded [[slopes]] of the hillsides is mainly wild flowers and {{fertile}} apple [[orchards]].',
            h: ['Một loại cây lá kim mọc nhiều ở vùng núi lạnh (Đà Lạt có rất nhiều).', 'Dòng nước nhỏ chảy ra sông. Số nhiều.', 'Từ chung chỉ cây cối, cỏ hoa của một vùng.', 'Phần đất nghiêng của sườn đồi. Số nhiều.', 'Nơi trồng nhiều cây ăn quả. Số nhiều.'] },
          { t: 'Above Manali, travellers can walk along the {{winding}} [[tracks]] through the {{narrow}} [[valleys]] and high mountain passes to the Himalayas or take part in the adventure sports on offer. They can also relax in the village of Vashisht, on the left [[bank]] of the Beas River just a few kilometres from Manali, where hot [[springs]] {{emerge}} from the rock at about 50 degrees centigrade.',
            h: ['Đường mòn nhỏ để đi bộ. Số nhiều.', 'Vùng đất thấp nằm giữa các ngọn núi. Số nhiều.', 'Phần đất dọc hai bên sông.', 'Nơi nước nóng tự trào lên từ lòng đất. Số nhiều.'] },
        ] },

      /* Bài 2 (Unit 25 – 1.3) – nghe: rainforest */
      { id: 'v13', type: 'text', track: 'u25-rainforest', ai: 'u25-rainforest',
        title: 'A tropical rainforest',
        how: 'Listen to the description of this photo and complete it with the words you hear.',
        paras: [
          { t: 'This is a tropical rainforest. It’s also sometimes called a <span class="exv">jungle</span>. The trees are probably very old as they have very thick [[trunks]]. It’s usually quite dark in the forest as not much [[sunlight|sun light]] gets through the trees. The [[plants]] that grow under the trees {{tend to|tend}} to have large [[leaves]] in an effort to get as much light as possible.',
            h: ['Phần thân to của cây. Số nhiều.', 'Ánh sáng của mặt trời (1 từ ghép).', 'Từ chung chỉ cây cỏ nói chung. Số nhiều.', 'Bộ phận màu xanh của cây hứng ánh sáng. Chú ý chính tả số nhiều.'] },
          { t: 'The [[soil]] in the rainforest is often very poor so the trees have {{shallow}} [[roots]], but some of them still manage to grow very tall with few [[branches]] near the bottom. They put all their energy into reaching the light! Rainforests are full of {{wildlife}}, from [[insects]] and snakes on the forest floor to monkeys and [[butterflies]] higher up.',
            h: ['Lớp đất cây mọc lên.', 'Phần của cây nằm dưới đất. Số nhiều.', 'Phần mọc ra từ thân cây. Số nhiều.', 'Những con vật nhỏ có 6 chân. Số nhiều.', 'Con vật bay, cánh nhiều màu. Chú ý chính tả số nhiều của từ tận cùng bằng -y.'] },
        ] },

      /* Bài 3 (Unit 25 – 1.4) – từ trái nghĩa */
      { id: 'v14', type: 'list', drag: true,
        only: ['cultivated', 'mountainous', 'muddy', 'steep', 'straight', 'wide'],
        title: 'Opposites',
        how: 'Match the adjectives with their opposites. Write one word from the box.',
        box: ['{{cultivated}}', '~deep', '{{mountainous}}', '{{muddy}}', '{{steep}}', 'straight', 'wide'],
        examples: [ '{{shallow}} ↔ [[deep]]' ],
        items: [
          { t: '{{narrow}} ↔ [[wide]]', h: '“narrow” = hẹp.' },
          { t: '{{winding}} ↔ [[straight]]', h: '“winding” = quanh co, uốn lượn.' },
          { t: 'clear ↔ [[muddy]]', h: '“clear” ở đây nói về nước trong vắt.' },
          { t: '{{wild}} ↔ [[cultivated]]', h: '“wild” (đất) = hoang dã, chưa có ai trồng trọt.' },
          { t: '{{flat}} ↔ [[mountainous]]', h: '“flat” (vùng đất) = bằng phẳng.' },
          { t: '{{gentle}} ↔ [[steep]]', h: '“gentle” (con dốc) = thoai thoải.' },
        ] },

      /* Bài 4 (Unit 25 – 3.1) – word building */
      { id: 'v31', type: 'list', side: true, pics: [0, 1, 2, 3, 4, 5].map(i => 'u25-weather-' + i),
        title: 'Word building',
        how: 'Complete the sentences with new words made from the words in the box.',
        box: ['{{freeze}}', '{{globe}}', '{{mist}}', '~storm', '{{tropic}}', 'warm'],
        examples: [ 'Yesterday the weather was so [[stormy]] that the waves were {{crash|crashing}} against the houses by the beach.' ],
        items: [
          { t: 'They were able to skate on the lake because it was [[frozen]].', h: 'Cần tính từ sau “was”. “freeze” là động từ bất quy tắc: freeze – froze – ?' },
          { t: 'We climbed to the top of the mountain but it was so [[misty]] we couldn’t see much.', h: 'Cần tính từ sau “so”. Làm giống ví dụ (storm → ?).' },
          { t: 'Everybody is staying inside as the {{forecast}} says a [[tropical]] storm is on its way.', h: 'Cần tính từ đứng trước danh từ “storm”. Đuôi tính từ hay gặp: -y, -al, -ic…' },
          { t: 'We always {{appreciate}} the [[warmth]] of the sun after a long cold winter.', h: 'Sau “the … of” cần danh từ (giống strong → strength).' },
          { t: 'It is thought that some unusual weather is caused by [[global]] warming.', h: 'Cần tính từ đứng trước “warming”. Hiện tượng “nóng lên toàn cầu”.' },
        ] },

      /* Bài 5 – Reading and Use of English Part 6 (không lấy Writing) */
      { id: 'rue6', type: 'text', drag: true, ai: 'u25-patagonia',
        title: 'Reading Part 6: A trip to Patagonia',
        how: 'Six sentences have been removed from the article. Choose from the sentences A–G the one which fits each gap. There is one extra sentence.',
        tip: 'Đọc cả đoạn, chọn câu khớp với ý <b>cả trước và sau</b> chỗ trống. Chú ý các từ nối và đại từ (it, this, therefore…).',
        sents: [
          'At that point, I was more focused on staying {{upright}} than {{spot|spotting}} pumas.',
          'Suddenly, a {{fleeting}} shadow sent a {{bolt}} of excitement through us.',
          'My goal, on the other hand, was to {{spot}} Patagonia’s rare big cats and other {{wildlife}}.',
          'The {{thunderclap}} of a distant {{avalanche}} was the only {{disturbance}} of the peace.',
          'But with only 50 of these large cats in a huge area, there were still no {{guarantees}}.',
          '{{apparently|Apparently}}, the best thing to do is stand completely still and all should be well.',
          '{{rumours|Rumours}} of recent puma {{sighting|sightings}} were {{plentiful}}.',
        ],
        paras: [
          { t: '<b class="ph">A trip to Patagonia</b><br><i>Laura Holt goes in search of {{pumas}}, the large wild cats of South America</i>' },
          { t: 'Taking in a large area of Chile and Argentina, running along the Andes and down to where South America flicks its tail towards Antarctica, is a region called Patagonia and I was there on holiday. It was only my first day in the Torres del Paine National Park, a wild {{portion}} of Chilean Patagonia that’s {{lavished}} with {{towering}} {{glaciers}}, {{snow-clad}} valleys and dramatic peaks.' },
          { t: 'Some other {{intrepid}} travellers come here to {{tackle}} the {{formidable}} ‘W’ circuit – an extended {{trek}} that links five key points in the national park over several days of {{scrambling}} up and down mountains. [[C]] I therefore planned to take a more {{leisurely}} pace, in the back of a {{chauffeur-driven}} van.',
            h: 'Câu trước nói về “other travellers”. Câu sau có “therefore”. Câu trống nói gì về chính tác giả?' },
          { t: 'We gathered around a fire on the first night at camp. [[G]] A mother and her {{cubs}} had been {{spot|spotted}} in the valley days before and a lone male had been seen casually {{strolling}} across the camp’s wooden walkways. But by far the most {{startling}} tale was of a young puma cub which had found its way through an unlocked door into a hotel.',
            h: 'Sau chỗ trống là nhiều câu chuyện người ta kể bên đống lửa. Câu nào giới thiệu những câu chuyện đó?' },
          { t: 'The next morning, we drove into the Patagonian {{plains}}. Overhead, {{majestic}} {{birds of prey}} carved black shadows against a brilliant blue sky. At Lake Sarmiento, oystercatchers squawked as we approached and elegant ostrich-like rheas pranced past like ballerinas. [[B]] It was too large to be a grey fox and too small to be a guanaco, the curious llama-like creature that {{roams}} these lands.',
            h: 'Câu sau bắt đầu bằng “It was too large…”: “It” là thứ gì vừa xuất hiện trong câu trống?' },
          { t: '‘Did you see that?’, my guide, Felipe, pointed. ‘Puma?’ I replied. ‘I think so,’ said Felipe. A {{sighting}} of this size was so lucky. Even if it was over in a flash. But I suddenly felt {{vulnerable}}, out there in the {{wilderness}}, with nothing but a stick to defend myself if it came near. [[F]] Even so, I hoped I wouldn’t have to put the theory to the test.',
            h: 'Câu sau nhắc đến “the theory” (cách làm theo lý thuyết). Câu trống phải nói ra cách đó.' },
          { t: 'After a {{hearty}} barbecue beside the Blue Lagoon, it was time to set off again. We {{hurtled}} down unmade mountain roads at {{breakneck}} speed, past the milky green glacial flow of the Paine River. [[A]] But I was soon back at the camp, {{exhilarated}} and {{utterly}} exhausted.',
            h: 'Câu trước tả xe lao rất nhanh trên đường núi gồ ghề. Lúc đó tác giả lo điều gì?' },
          { t: 'Over the next few days, the pace picked up steadily. There was a walk up to the Mirador Cuernos, through silent valleys of {{grazing}} animals, to a startling {{lookout point}}. [[D]] On the way down, we watched herds of horses {{gallop}} past isolated farms with red corrugated roofs.',
            h: 'Câu trước tả những thung lũng “silent”. Câu trống tiếp tục ý đó.' },
          { t: 'On the final day I said goodbye and drove out of the park. The closest I had come to seeing a puma may have been a {{fleeting}} {{glimpse}} but I realised it mattered little. For my search had made me study every {{crag}} and cave, bush and {{boulder}} in this vast, ultimately unknowable land all the more intensely.' },
        ] },
    ],
  }],

  /* ===================== TUẦN 2 – Grammar Unit 2 ===================== */
  2: [{
    kind: 'Grammar', icon: '📘', code: 'Unit 2', title: 'Past tenses',
    copy: false,
    newWords: ['coach', 'revision', 'queue', 'autograph', 'embarrass', 'diary', 'application form', 'receptionist', 'crash pc',
      'depressed', 'pay rise', 'independent', 'ground floor', 'thieves', 'break into', 'tune', 'hit songs', 'ancient', 'amazed'],
    // Ô Grammar đặt SAU 2 bài nghe mở đầu (grammarAfter: 2). Ví dụ KHÔNG trùng câu trong bài tập.
    grammarAfter: 2,
    grammar: `
      <h4>1. Quá khứ đơn (Past simple)</h4>
      <p class="fml">(+) V-ed / V2 &nbsp;·&nbsp; (−) didn’t + V &nbsp;·&nbsp; (?) Did … + V?</p>
      <ul>
        <li>Việc đã xong trong quá khứ: <i>We <b>visited</b> Da Nang last summer.</i></li>
        <li>Chuỗi việc xảy ra nối tiếp: <i>She <b>opened</b> the door, <b>looked</b> around and <b>smiled</b>.</i></li>
        <li>Tình huống lâu dài / việc lặp lại trong quá khứ: <i>He <b>lived</b> in Hue for ten years.</i></li>
      </ul>
      <h4>2. Quá khứ tiếp diễn (Past continuous)</h4>
      <p class="fml">(+) was / were + V-ing &nbsp;·&nbsp; (−) wasn’t / weren’t + V-ing &nbsp;·&nbsp; (?) Was / Were … + V-ing?</p>
      <ul>
        <li>Việc đang diễn ra thì có việc khác xen vào (<i>when / while</i>): <i>I <b>was cooking</b> when the lights <b>went</b> out.</i></li>
        <li>Hai việc diễn ra cùng lúc: <i>Mum <b>was reading</b> while Dad <b>was watching</b> TV.</i></li>
        <li><b>always</b> + V-ing = phàn nàn: <i>My little brother <b>was always taking</b> my pens!</i></li>
        <li>Dự định không thành (<i>plan, hope, think of</i>): <i>We <b>were planning</b> a picnic, but it rained.</i></li>
        <li>⚠ Động từ trạng thái (<i>know, want, like, believe…</i>) không dùng -ing: <i>I <b>knew</b> the answer.</i> (không nói <s>was knowing</s>)</li>
      </ul>
      <h4>3. used to / would + V: thói quen trong quá khứ, bây giờ KHÔNG còn</h4>
      <p class="fml">(+) used to + V &nbsp;·&nbsp; (−) didn’t use to + V &nbsp;·&nbsp; (?) Did … use to + V?</p>
      <ul>
        <li><i>I <b>used to play</b> football every afternoon.</i> (bây giờ không chơi nữa)</li>
        <li><b>would</b> + V chỉ dùng cho <b>hành động</b> lặp lại: <i>On Sundays, Grandpa <b>would take</b> us fishing.</i></li>
        <li>Trạng thái (<i>be, have, like…</i>) chỉ dùng <b>used to</b>: <i>She <b>used to have</b> long hair.</i> (không nói <s>would have</s>)</li>
      </ul>
      <h4>4. be / get used to + V-ing / danh từ (khác với used to + V!)</h4>
      <ul>
        <li><b>be used to</b> = đã quen: <i>I<b>’m used to</b> getting up early.</i></li>
        <li><b>get used to</b> = dần dần quen: <i>You’ll soon <b>get used to</b> the noise.</i></li>
        <li>Dùng được ở mọi thì: <i>is used to · was used to · will get used to · got used to…</i></li>
        <li>So sánh: <i>I <b>used to live</b> in Hanoi.</i> (trước đây sống, giờ không) ≠ <i>I<b>’m used to living</b> in Hanoi.</i> (đã quen sống ở đó)</li>
      </ul>`,
    ex: [
      /* Bài 1 (Context listening 1, không có bước đoán) – ai đã làm việc gì */
      { id: 'l1', type: 'list', track: 'u2-listening',
        title: 'Listening: Jack’s day in London',
        how: 'Listen to Jack talking to his grandmother. Who did these things? Choose J (Jack), M (Jack’s mother) or G (Gran).',
        examples: [ 'go to London ((*J/M/G))' ],
        items: [
          { t: 'see a famous footballer ((*J/M/G))', h: 'Nghe đoạn xếp hàng mua vé xem phim.' },
          { t: 'go up to town alone ((J/M/*G))', h: 'Nghe đoạn bà kể chuyện ngày xưa: “When I was your age…”.' },
          { t: '{{worry}} about school work ((J/*M/G))', h: 'Nghe câu cuối của bà: “But don’t tell your mother…”.' },
          { t: 'go to a club ((*J/M/G))', h: 'Nghe câu cuối của Jack, sau khi xem phim.' },
        ] },

      /* Bài 2 (Context listening 4) – nghe lại, điền đúng từ người nói dùng */
      { id: 'l4', type: 'list', track: 'u2-listening',
        title: 'Listen again: complete the sentences',
        how: 'Listen again and complete the sentences with the words that the speakers use.',
        items: [
          { t: 'We did some {{revision}} for our exams while we [[were travelling|were traveling]].', h: 'Một việc kéo dài (đi đường) đang diễn ra trong lúc làm việc khác.' },
          { t: 'When we [[were queuing|were queueing]] for the cinema, we saw a really famous footballer.', h: 'Việc đang diễn ra thì gặp cầu thủ (việc xen vào). Động từ: queue.' },
          { t: 'He [[was buying]] a burger and all the crowds [[were walking]] past but nobody noticed him except me.',
            h: ['Hai việc diễn ra cùng lúc. Chủ ngữ “he”.', 'Hai việc diễn ra cùng lúc. Chủ ngữ “the crowds” số nhiều.'] },
        ] },

      /* Bài 3 (Grammar ex 2) – quá khứ đơn / quá khứ tiếp diễn */
      { id: 'g2', type: 'list',
        title: 'Past simple or past continuous?',
        how: 'Fill in the gaps with the past simple or past continuous form of the verbs in brackets.',
        examples: [ 'My parents [[got]] (get) to know each other when they [[were studying]] (study) at university.' ],
        items: [
          { t: 'Doctor Fisher [[travelled|traveled]] (travel) widely as a young man and [[always kept]] (always keep) a {{diary}}.',
            h: ['Việc đã xong trong quá khứ (khi còn trẻ).', 'Thói quen trong quá khứ, không phải phàn nàn. Nhớ vị trí của “always”.'] },
          { t: 'I [[saw]] (see) my brother and his friend when I [[was waiting]] (wait) for the bus, but they [[didn’t see|did not see]] (not see) me.',
            h: ['Việc ngắn xen vào.', 'Việc đang diễn ra thì có việc khác xen vào.', 'Câu phủ định của việc ngắn.'] },
          { t: 'Lily [[filled]] (fill) in the {{application form}} and [[gave]] (give) it to the {{receptionist}}.',
            h: ['Chuỗi việc nối tiếp nhau.', 'Việc tiếp theo trong chuỗi; động từ bất quy tắc.'] },
          { t: 'While I [[was working]] (work) in Rome, I [[met]] (meet) a girl who [[looked]] (look) just like your sister.',
            h: ['“While” + việc kéo dài.', 'Việc ngắn xen vào; động từ bất quy tắc.', '“look like” (trông giống) là động từ trạng thái.'] },
          { t: 'Simon [[bought]] (buy) a new laptop because his old one [[was always crashing]] (always crash).',
            h: ['Việc đã xong; động từ bất quy tắc.', '“always” + ý phàn nàn: xem mục 2 trong ô Grammar.'] },
          { t: 'I [[missed]] (miss) your text because my phone [[was charging]] (charge) in another room.',
            h: ['Việc đã xong.', 'Việc đang diễn ra lúc tin nhắn đến.'] },
          { t: 'Anna’s feeling {{depressed}} because she [[was hoping]] (hope) for a {{pay rise}} last week, but she [[didn’t get|did not get]] (not get) one.',
            h: ['Mong đợi nhưng không thành: xem mục 2 trong ô Grammar.', 'Câu phủ định, việc đã xong.'] },
        ] },

      /* Bài 4 (Grammar ex 3) – chọn dạng đúng trong đoạn văn */
      { id: 'g3', type: 'text',
        title: 'My granny',
        how: 'Choose the correct form of the verbs in this text.',
        paras: [
          { t: 'My granny is 93 and she’s come to live with us at our house. We’re all pleased because we love having her near us. She’s a very {{independent}} person and until this year, she <span class="exv">refused</span> to move to the flat on our {{ground floor}}. But last month she suddenly ((*changed/was changing)) her mind and I ((*asked/would ask)) her why. She explained that for years, nobody in her village ((*would lock/was locking)) their front doors and the place ((*used to feel/would feel)) safe, but last month she ((*met/was meeting)) a neighbour in the street when she ((*was walking/would walk)) home from the shops and ((*heard/was hearing)) some bad news. {{thieves|Thieves}} ((*were breaking/got used to breaking)) into people’s houses while they ((*were sitting/would sit)) in their back gardens.',
            h: ['Một việc ngắn, đã xong (last month).', 'Việc ngắn, đã xong.', 'Thói quen nhiều năm trước, giờ không còn: “would” + hành động.', '“feel safe” là trạng thái: would không dùng được.', 'Việc ngắn xen vào.', 'Việc đang diễn ra thì gặp hàng xóm.', 'Việc ngắn, nối tiếp.', 'Việc đang diễn ra lúc đó (không phải “quen dần”).', 'Hai việc diễn ra cùng lúc.'] },
          { t: 'She ((*realised/was realising)) that she ((wasn’t wanting/*didn’t want)) to live alone any more. She ((*isn’t used/didn’t use)) to being in the town yet, but it’s not as difficult as she ((was thinking/*thought)) it might be, and she loves seeing us more often.',
            h: ['“realise” là động từ trạng thái.', '“want” là động từ trạng thái.', 'Sau đó là “to being” (V-ing): be used to = quen với. Hiện tại (yet).', '“think” = cho rằng (ý kiến) → không dùng -ing.'] },
        ] },

      /* Bài 5 (Grammar ex 4 → dịch Việt – Anh, có gợi ý cụm từ khó) */
      { id: 'tr4', type: 'list', trans: true,
        title: 'Translate: be / get used to',
        how: 'Translate the sentences into English. Use be used to or get used to + -ing or a noun. The 💬 phrases will help you.',
        tip: 'Dịch cả câu sang tiếng Anh. Dùng <b>be used to</b> (đã quen) hoặc <b>get used to</b> (dần quen) + V-ing hoặc danh từ.',
        examples: [ '<div class="tvi">Sáng nay Rita rất mệt. Cô ấy không quen đi ngủ muộn.</div><span class="exv">Rita’s very tired this morning. She isn’t used to going to bed late.</span>' ],
        items: [
          { vi: 'Đừng lo cho bọn trẻ: chúng đã quen đi học bằng xe buýt rồi.', ph: '<i>đi học bằng xe buýt</i> = go to school by bus',
            t: '[[Don’t worry about the children: they’re used to going to school by bus.|Don’t worry about the children: they’re already used to going to school by bus.|Don’t worry about the kids: they’re used to going to school by bus.|Don’t worry about the children: they’ve got used to going to school by bus.|Don’t worry about the children: they’re used to taking the bus to school.]]',
            h: '“đã quen” = be used to + V-ing. Chủ ngữ “they”.' },
          { vi: 'Sếp mới của tôi quen ra lệnh chứ không quen nhận lệnh.', ph: '<i>ra lệnh</i> = give orders · <i>nhận lệnh</i> = receive orders',
            t: '[[My new boss is used to giving orders, not receiving them.|My new boss is used to giving orders, not receiving orders.|My new boss is used to giving orders, not to receiving them.|My new boss is used to giving orders, but not receiving them.|My new boss is used to giving orders and not receiving them.|My new boss is used to giving orders, not taking them.]]',
            h: 'be used to + V-ing (give → giving). Chủ ngữ số ít.' },
          { vi: 'Cô ấy không quen uống cà phê rất đặc và nó đã làm cô ấy bị ốm.', ph: '<i>cà phê rất đặc</i> = very strong coffee · <i>làm ai bị ốm</i> = make somebody ill',
            t: '[[She wasn’t used to drinking very strong coffee and it made her ill.|She wasn’t used to drinking very strong coffee, so it made her ill.|She wasn’t used to drinking very strong coffee and it made her sick.|She wasn’t used to drinking very strong coffee, so she got ill.|She wasn’t used to drinking very strong coffee and she got ill.|She wasn’t used to drinking very strong coffee and she became ill.]]',
            h: 'Chuyện đã xảy ra → be ở quá khứ. Câu phủ định + V-ing.' },
          { vi: 'Bạn đã quen với khí hậu của chúng tôi chưa, hay bạn vẫn nhớ ánh nắng?', ph: '<i>khí hậu</i> = climate · <i>nhớ ánh nắng</i> = miss the sunshine',
            t: '[[Are you getting used to our climate or do you still miss the sunshine?|Have you got used to our climate or do you still miss the sunshine?|Have you gotten used to our climate or do you still miss the sunshine?|Are you used to our climate or do you still miss the sunshine?|Have you got used to our climate yet or do you still miss the sunshine?|Are you used to our climate yet or do you still miss the sunshine?|Are you getting used to our climate or do you still miss the sun?|Have you got used to our climate or do you still miss the sun?]]',
            h: 'Câu hỏi: đưa trợ động từ lên trước “you”. get used to + danh từ (our climate).' },
          { vi: 'Trước đây tôi chưa bao giờ ở một khách sạn đắt tiền như thế, nhưng tôi đã nhanh chóng quen với nó.', ph: '<i>một khách sạn đắt tiền như thế</i> = such an expensive hotel · <i>nhanh chóng</i> = soon / quickly',
            t: '[[I had never stayed in such an expensive hotel before, but I soon got used to it.|I’d never stayed in such an expensive hotel before, but I soon got used to it.|I had never stayed in such an expensive hotel before, but I quickly got used to it.|I’d never stayed in such an expensive hotel before, but I quickly got used to it.|I never stayed in such an expensive hotel before, but I soon got used to it.|I had never stayed in a hotel as expensive as that before, but I soon got used to it.]]',
            h: '“dần quen” ở quá khứ = got used to + it.' },
        ] },

      /* Bài 6 – Exam practice: Reading and Use of English Part 1 */
      { id: 'rue1', type: 'text', part: 'Exam practice',
        title: 'Reading and Use of English Part 1: A musician is discovered',
        how: 'Read the text and choose the answer (A, B, C or D) which best fits each gap. There is an example at the beginning (0).',
        tip: 'If you are unsure, first cross out the answers that are wrong.',
        paras: [
          { t: 'When Jimmy Yates was a small boy, his family <span class="exv">spent</span> their holidays on his grandfather’s farm. This was in a valley ((*surrounded/closed/held/circled)) by mountains. It was during one of these visits that Jimmy’s ((talent/gift/*ability/skill)) to remember a {{tune}} led to the suggestion that the boy should ((*take up/start up/pick up/join up)) a musical instrument.',
            h: ['Thung lũng được núi … (bao quanh).', 'Danh từ đi với “to + V”: khả năng làm gì.', 'Bắt đầu học (một nhạc cụ, một môn thể thao).'] },
          { t: 'One evening a discussion ((happened/came/entered/*arose)) among the adults about the differences between two {{hit songs}}. His father tried to prove the ((comparison/closeness/likeness/*similarity)) of the two tunes by playing them, not very well, on his guitar. No one thought that Jimmy, who was only five, was listening, but suddenly he made his ((path/*way/route/line)) to the {{ancient}} piano which stood in the corner and played first one of the tunes and then the other. The family was {{amazed}} ((so/although/when/*as)) no one had heard him play any music before. In this way, Jimmy’s musical ((work/living/*career/study)) began.',
            h: ['Một cuộc tranh luận … (nảy sinh). Động từ đi với “discussion / problem”.', 'Bố muốn chứng minh hai bài giống nhau ở điểm nào.', 'make one’s … to = đi tới đâu.', 'Liên từ chỉ lý do (= because).', 'Con đường nghề nghiệp lâu dài.'] },
        ] },

      /* Bài 7 – Grammar focus task: động từ bất quy tắc */
      { id: 'gft', type: 'list',
        title: 'Grammar focus: irregular past forms',
        how: 'Write the past simple form of these verbs from the exam text.',
        examples: [ 'begin → [[began]]' ],
        items: [
          { t: 'arise → [[arose]]' }, { t: 'come → [[came]]' }, { t: 'go → [[went]]' }, { t: 'hear → [[heard]]' },
          { t: 'hold → [[held]]' }, { t: 'lead → [[led]]' }, { t: 'make → [[made]]' }, { t: 'spend → [[spent]]' },
          { t: 'stand → [[stood]]' }, { t: 'take → [[took]]' }, { t: 'think → [[thought]]' },
        ].map(x => Object.assign(x, { h: 'Động từ bất quy tắc: xem cột 2 trong bảng động từ bất quy tắc.' })) },
    ],
  }, {
  /* ===================== TUẦN 2 · bài 2 – Vocabulary Unit 26 ===================== */
    kind: 'Vocabulary', icon: '🥗', code: 'Unit 26', title: 'Living a healthy life',
    // chép vở: 14 từ chính + 6 từ là đáp án (hiện sau khi nộp) = 20 từ
    newWords: ['vitamins', 'protein', 'fibre', 'carbohydrate', 'calories', 'lean meat', 'dairy products', 'junk food', 'immune system',
      'blister', 'sore throat', 'stomach upset', 'run down', 'jet-lagged'],
    newWordsAfter: ['cut down on', 'put on weight', 'come down with', 'take up', 'prescription', 'stitches'],
    ex: [
      /* Bài 1 (1.1) – hai bữa ăn: nhiều / ít chất gì */
      { id: 'h11', type: 'list', img: 'u26-meals.jpg',
        title: 'Healthy or unhealthy?',
        how: 'Look at the two meals. Is each meal high or low in these things?',
        examples: [ 'salt: Meal A ((*high/low)) · Meal B ((high/*low))' ],
        items: [
          { t: 'fat: Meal A ((*high/low)) · Meal B ((high/*low))', h: ['Burger + bánh kem: nhiều mỡ.', 'Cá + rau + cam: ít mỡ.'] },
          { t: 'sugar: Meal A ((*high/low)) · Meal B ((high/*low))', h: ['Nước ngọt + bánh kem.', 'Bữa B không có đồ ngọt.'] },
          { t: '{{vitamins}}: Meal A ((high/*low)) · Meal B ((*high/low))', h: ['Bữa A có rau quả không?', 'Cam, rau, nước ép.'] },
          { t: '{{fibre}}: Meal A ((high/*low)) · Meal B ((*high/low))', h: ['Chất xơ có nhiều trong rau, quả.', 'Rau, cam: nhiều chất xơ.'] },
          { t: '{{protein}}: Meal A ((*high/low)) · Meal B ((*high/low))', h: ['Thịt trong burger là chất đạm.', 'Cá cũng là chất đạm.'] },
          { t: '{{carbohydrate}}: Meal A ((*high/low))', h: 'Bánh mì burger + bánh ngọt: nhiều tinh bột.' },
          { t: '{{calories}}: Meal A ((*high/low))', h: 'Đồ ăn nhanh, đồ ngọt: rất nhiều năng lượng.' },
        ] },

      /* Bài 2 (1.2) – nghe: anh ấy có nhắc tới không (bỏ “eating substantial portions”: sách và bài nghe lệch nhau) */
      { id: 'h12', type: 'list', track: 'u26-sportsman',
        title: 'Listening: a sportsman’s lifestyle',
        how: 'Listen to a sportsman talking about his lifestyle. Does he mention these things?',
        items: [
          { t: 'going on a {{diet}} ((Yes/*No))', h: 'Anh ấy nói về chế độ ăn cân bằng, nhưng có nói đang ăn kiêng để giảm cân không?' },
          { t: 'eating {{lean meat}} ((*Yes/No))', h: 'Nghe câu đầu: “I consume a lot of protein, especially fish and…”.' },
          { t: 'needing {{carbohydrate}} for energy ((*Yes/No))', h: 'Nghe đoạn nói về pasta và khoai tây.' },
          { t: 'not putting on weight ((*Yes/No))', h: 'Nghe đoạn nói về khẩu phần ăn lớn.' },
          { t: 'cutting out fat ((Yes/*No))', h: 'Anh ấy cắt giảm muối, nhưng có nói bỏ hẳn chất béo không?' },
          { t: 'doing regular training ((*Yes/No))', h: 'Nghe đoạn “two evenings a week with my local team”.' },
          { t: 'drinking coffee ((Yes/*No))', h: 'Anh ấy chỉ nói về một loại đồ uống, uống rất nhiều.' },
          { t: 'getting enough sleep ((*Yes/No))', h: 'Nghe đoạn “eight hours…”.' },
          { t: 'handling {{stress}} ((*Yes/No))', h: 'Nghe câu cuối cùng.' },
        ] },

      /* Bài 3 (1.3) – nghe lại: đúng / sai */
      { id: 'h13', type: 'list', track: 'u26-sportsman',
        title: 'Listen again: true or false?',
        how: 'Listen again. What would the sportsman say to these statements? True or false?',
        examples: [ 'I eat lots of fruit and vegetables. ((*True/False))' ],
        items: [
          { t: 'I’ve stopped eating {{dairy products}}. ((True/*False))', h: 'Anh ấy nói gì về sữa và phô mai?' },
          { t: 'I’ve {{cut down on}} chocolate. ((*True/False))', h: 'Nghe đoạn “I can’t resist chocolate either…”.' },
          { t: 'I occasionally eat {{junk food}}. ((True/*False))', h: 'Anh ấy “avoid” đồ ăn nhanh.' },
          { t: 'I go to the gym regularly. ((*True/False))', h: 'Nghe đoạn “three times a week”.' },
          { t: 'I’ve recently given up smoking. ((True/*False))', h: 'Anh ấy đã từng hút thuốc chưa?' },
          { t: 'I drink lots of water. ((*True/False))', h: 'Nghe đoạn “a huge amount of…”.' },
          { t: 'I don’t get much sleep at the weekend. ((True/*False))', h: 'Anh ấy cố ngủ bao nhiêu tiếng mỗi đêm?' },
        ] },

      /* Bài 4 (1.5) – phrasal verbs (phải chia dạng → gõ, khung từ bên cạnh) */
      { id: 'h15', type: 'text', side: true,
        title: 'Phrasal verbs: stay healthy',
        how: 'Complete the paragraph with the correct form of the phrasal verbs in the box.',
        box: ['come down with', 'cut down on', 'get round to', 'go for', '~keep to', 'live on', 'put on', 'take up'],
        paras: [
          { t: 'If you want to stay healthy, you need to <span class="exv">keep to</span> a healthy diet. Eat plenty of fruit, vegetables and salad and [[cut down on]] salt, fat and processed sugar. And if you want to avoid [[putting on]] weight, it’s definitely best not to [[live on]] {{junk food}}, because it contains all those things. Also, whatever your age, it’s important to [[get round to]] doing exercise on a regular basis, so think about [[taking up]] a sport, or [[going for]] a regular walk or run. By doing all these things, you should build up a healthy {{immune system}} and avoid [[coming down with]] colds all the time.',
            h: ['Ăn / dùng ít đi.', 'Sau “avoid” động từ thêm -ing; “tăng” cân.', 'Chỉ ăn một loại thức ăn mãi.', 'Cuối cùng cũng chịu làm.', 'Sau “think about” thêm -ing; bắt đầu chơi một môn.', 'Sau “or” vẫn là -ing (song song với ý trước); đi dạo / chạy.', 'Sau “avoid” thêm -ing; bị cảm.'] },
        ] },

      /* Bài 5 (2.1) – nối bệnh nhẹ với nguyên nhân (kéo thả A–F) */
      { id: 'h21', type: 'list', drag: true,
        title: 'Minor medical problems',
        how: 'Match the minor medical problems with the possible causes (A–F).',
        sents: ['You’re just {{recovering}} from flu.', 'You’ve had a bad {{cough}}.', 'You’ve eaten some {{undercooked}} meat.', 'You’ve just done a long flight.', 'You’re getting a cold.', 'You’ve been wearing new shoes.'],
        examples: [ 'get a {{blister}} → [[F]]' ],
        items: [
          { t: 'have a {{stomach upset}} [[C]]', h: 'Đau bụng thường do ăn phải gì?' },
          { t: 'have a {{sore throat}} [[E]]', h: 'Đau họng hay là dấu hiệu sắp bị gì?' },
          { t: 'feel {{run down}} [[A]]', h: 'Mệt mỏi, yếu sau một trận ốm.' },
          { t: 'lose your voice [[B]]', h: 'Mất giọng sau khi ho nhiều.' },
          { t: 'be {{jet-lagged}} [[D]]', h: 'Lệch múi giờ sau khi làm gì?' },
        ] },

      /* Bài 6 (2.2) – chọn từ đúng */
      { id: 'h22', type: 'list',
        title: 'At the doctor’s',
        how: 'Choose the correct words in these sentences.',
        tip: '<b>prescription</b> = paper from the doctor for your medicine · <b>receipt</b> = paper that shows you have paid · <b>recipe</b> = instructions for cooking.',
        examples: [ 'If you have burnt yourself badly, you go to the ((*{{casualty department}}/local surgery)).' ],
        items: [
          { t: 'If you cut your hand and need ((scars/*stitches)), the doctor will give you a local {{anaesthetic}}.', h: 'Khâu vết cắt lại, không phải vết sẹo.' },
          { t: 'If you suffer from {{hay fever}}, the doctor will give you ((*antihistamines/antibiotics)).', h: 'Dị ứng phấn hoa → thuốc chống dị ứng.' },
          { t: 'If you need medicine, the doctor will give you a ((recipe/*prescription)) to take to the local {{pharmacy}}.', h: 'Xem mẹo bên trên: giấy bác sĩ kê thuốc.' },
          { t: 'If you break your leg, the doctor will put it in ((*plaster/bandage)) as soon as possible.', h: 'Gãy chân thì phải bó cứng lại.' },
          { t: 'When travelling to some countries, you might need a ((protection/*vaccination)) for a disease like yellow fever.', h: 'Tiêm để phòng bệnh trước khi đi.' },
          { t: 'If you need weighing, the nurse will ask you to step on the ((weights/*scales)).', h: 'Dụng cụ để đứng lên cân.' },
          { t: 'If the ((*symptoms/treatments)) of your illness are obvious, it is easy for your doctor to decide what’s wrong.', h: 'Dấu hiệu của bệnh, giúp bác sĩ đoán bệnh.' },
        ] },

      /* Bài 7 (3.1) – phrasal verbs với make (kéo thả nghĩa A–E) */
      { id: 'h31', type: 'list', drag: true,
        title: 'Phrasal verbs with “make”',
        how: 'Match each sentence with its meaning (A–E). The phrasal verbs are in bold.',
        sents: ['Someone did something good to {{compensate}} for something they hadn’t done before.', 'Someone headed in a particular direction.', 'Someone decided to use something in a different way.', 'Someone invented a reason for something which happened to them.', 'Someone was unable to understand what another person was saying.'],
        examples: [ 'I didn’t want to play hockey, so I <b>made up</b> a story about {{twist ankle|twisting my ankle}}. → [[D]]' ],
        items: [
          { t: 'She didn’t visit me when I was ill, but she <b>made up for</b> it by sending me some flowers. [[A]]', h: 'Làm việc tốt để bù lại.' },
          { t: 'Sophie didn’t know which {{ward}} her brother was on, so she <b>made for</b> the information desk. [[B]]', h: 'Đi về phía quầy thông tin.' },
          { t: 'The nurse spoke so softly that I couldn’t <b>make out</b> what she was saying about my medicine. [[E]]', h: 'Không nghe rõ, không hiểu được.' },
          { t: 'The old {{operating theatres}} are no longer used, so the hospital has <b>made</b> them <b>into</b> {{accommodation}} for nursing staff. [[C]]', h: 'Biến phòng mổ cũ thành chỗ ở.' },
        ] },

      /* Bài 8 – Exam practice: Reading and Use of English Part 2 (không lấy Writing) */
      { id: 'rue2', type: 'text', part: 'Exam practice',
        title: 'Reading and Use of English Part 2: The importance of physical activity',
        how: 'Read the text and think of the word which best fits each gap. Use only ONE word in each gap. There is an example at the beginning (0).',
        tip: 'Read the whole text first to get a general idea of what it is about.',
        paras: [
          { t: 'The pace <span class="exv">of</span> modern life is very fast, and most people have busy and {{demanding}} lives. {{consequently|Consequently}}, eating [[a]] {{balanced diet|balanced diet}} and doing physical activity make a big difference to overall health. [[Although|Though|While]] we are all aware of how important exercise is for us, from our brains to our bones, many people spend far [[too]] little time exercising. The good news is that [[it]] is easier than you think to fit physical activity [[into]] your day because you can do it at [[any]] time and wherever suits you.',
            h: ['Mạo từ trước “balanced diet”.', 'Liên từ: “Mặc dù… nhưng…”.', '“far … little” = quá ít.', 'Chủ ngữ giả cho “is easier than you think to…”.', 'fit something … your day = sắp xếp vào.', '“at … time” = bất cứ lúc nào.'] },
          { t: 'Remember that your feet were made for walking, so use them [[whenever|when|if]] you get the chance. Walk around town, ignore lifts and {{escalators}}, and build up your leg {{muscles}} by climbing stairs. Next, get out and have fun. For example, kicking a ball about is a great way to spend time together [[as]] a family, or with friends.',
            h: ['“… you get the chance” = mỗi khi có cơ hội.', 'together … a family = cùng nhau như một gia đình.'] },
        ] },
    ],
  }],
  /* ===================== TUẦN 3 – Grammar Unit 3 ===================== */
  3: [{
    kind: 'Grammar', icon: '📘', code: 'Unit 3', title: 'Present perfect and past simple',
    copy: false,
    newWords: ['rainbow', 'desert island', 'coaching', 'invitation', 'patiently', 'anticipate', 'fabric', 'compulsory', 'helmet',
      'stunning', 'awards ceremonies', 'hopeless', 'publicist', 'advert', 'raise money', 'stylish', 'conscious', 'put off'],
    // Ô Grammar đặt SAU 2 bài nghe mở đầu (grammarAfter: 2). Ví dụ KHÔNG trùng câu / động từ trong bài tập.
    grammarAfter: 2,
    grammar: `
      <h4>1. Hiện tại hoàn thành (Present perfect simple)</h4>
      <p class="fml">(+) have / has + V3 &nbsp;·&nbsp; (−) haven’t / hasn’t + V3 &nbsp;·&nbsp; (?) Have / Has … + V3?</p>
      <ul>
        <li>Kéo dài từ quá khứ <b>tới bây giờ</b> (<i>for, since, How long…?</i>): <i>We<b>’ve known</b> each other since 2019.</i></li>
        <li>Trải nghiệm tới giờ, không nói lúc nào (<i>ever, never, before</i>): <i>Have you ever <b>visited</b> Hue?</i></li>
        <li>Vừa mới xảy ra / kết quả còn ở hiện tại (<i>just, already</i>): <i>Oh no! I<b>’ve lost</b> my keys.</i></li>
        <li>Chưa xong (<i>still, yet</i> + phủ định): <i>I <b>still</b> haven’t cleaned my room. · I haven’t cleaned it <b>yet</b>.</i></li>
        <li>Khoảng thời gian <b>chưa kết thúc</b> (<i>today, this week</i>): <i>It<b>’s rained</b> a lot this week.</i></li>
        <li>Sau so sánh nhất: <i>It’s the funniest film I<b>’ve ever watched</b>.</i></li>
        <li>Vị trí: <i>ever, never, already, just</i> đứng giữa <b>have</b> và V3 · <i>before, yet</i> đứng cuối câu · <i>still</i> đứng trước <b>haven’t</b>.</li>
      </ul>
      <h4>2. Quá khứ đơn (Past simple): thời điểm ĐÃ KẾT THÚC</h4>
      <ul>
        <li>Có mốc thời gian quá khứ (<i>yesterday, last year, ago, in 2020, When…?</i>): <i>I <b>lost</b> my keys yesterday.</i></li>
        <li>So sánh: <i>She<b>’s taught</b> here for five years.</i> (vẫn đang dạy) ≠ <i>She <b>taught</b> here for five years.</i> (giờ không dạy nữa)</li>
        <li>Hỏi <b>How long</b> (còn kéo dài) → hiện tại hoàn thành · Hỏi <b>When</b> → quá khứ đơn.</li>
      </ul>
      <h4>3. Hiện tại hoàn thành tiếp diễn (Present perfect continuous)</h4>
      <p class="fml">have / has been + V-ing</p>
      <ul>
        <li>Nhấn mạnh <b>quá trình, bao lâu</b>: <i>I<b>’ve been cooking</b> all morning.</i> (nên bếp mới bừa bộn)</li>
        <li>Nhấn mạnh <b>kết quả, bao nhiêu lần / cái</b> → dạng thường: <i>I<b>’ve cooked</b> three dishes.</i></li>
        <li>⚠ Động từ trạng thái (<i>know, believe, belong…</i>) không dùng -ing: <i>I<b>’ve known</b> him for years.</i> (không nói <s>have been knowing</s>)</li>
        <li>⚠ Không dùng hiện tại với <i>for / since</i>: <i>She<b>’s been teaching</b> here since May.</i> (không nói <s>She is teaching here since May</s>)</li>
      </ul>`,
    ex: [
      /* Bài 1 (Context listening 1–2; bỏ bước đoán theo tranh) – nghe ý chính */
      { id: 'l2', type: 'list', stack: true, track: 'u3-listening', ai: 'u3-neighbours',
        title: 'Listening: Mike and Lucy',
        how: 'Listen to Mike and Lucy. Choose the correct answers.',
        items: [
          { t: 'How do Mike and Lucy know each other? ((*A. They live next door to each other./B. They work in the same office./C. They were at school together.))', h: 'Nghe đoạn cuối: Lucy nói về việc sống ở đâu từ tháng Sáu.' },
          { t: 'What is Lucy’s problem? ((A. Her computer isn’t working, so she can’t write her essay./*B. Mike plays the saxophone and she can’t concentrate on her work./C. Mike never helps her with her history homework.))', h: 'Lucy nói: “you can help me by not…”.' },
        ] },

      /* Bài 2 (Context listening 3) – nghe lại, điền đúng lời người nói */
      { id: 'l3', type: 'list', track: 'u3-listening',
        title: 'Listen again: Mike and Lucy’s exact words',
        how: 'Listen again and complete Mike and Lucy’s exact words. Stop the recording when you need to.',
        examples: [ 'Mike: “I [[finished]] at lunchtime today.”' ],
        items: [
          { t: 'Mike: “I [[have been|’ve been]] at the gym this afternoon.”', h: 'Anh ấy vừa từ phòng gym về, “this afternoon” chưa hết.' },
          { t: 'Lucy: “I still [[haven’t finished|have not finished]] it.”', h: '“still” + phủ định: việc chưa xong tới giờ.' },
          { t: 'Lucy: “I [[started]] it last week.”', h: '“last week” = thời điểm đã kết thúc.' },
          { t: 'Mike: “I never [[enjoyed]] studying history at school.”', h: 'Thời đi học đã qua rồi.' },
          { t: 'Lucy: “I [[have lived|’ve lived]] next door since June.”', h: '“since June” và cô ấy vẫn sống ở đó.' },
          { t: 'Mike: “I [[have lived|’ve lived]] here for two years.”', h: '“for two years” và anh ấy vẫn sống ở đây.' },
          { t: 'Mike: “[[Nobody’s ever complained|Nobody has ever complained]] before.”', h: 'Từ trước tới giờ chưa ai phàn nàn. Có “ever”.' },
        ] },

      /* Bài 3 (Grammar ex 2) – hiện tại hoàn thành hay quá khứ đơn */
      { id: 'g2', type: 'list',
        title: 'Present perfect or past simple?',
        how: 'Fill in the gaps with the present perfect or past simple form of the verbs in brackets.',
        examples: [ 'This is only the second time I [[have ever flown|’ve ever flown]] (ever fly) in an aeroplane.' ],
        items: [
          { t: 'The child [[slept]] (sleep) from seven till seven without waking once.', h: 'Đêm qua, đã kết thúc. Động từ bất quy tắc.' },
          { t: 'Gabriella [[has grown|’s grown]] (grow) five centimetres since last month.', h: '“since” + vẫn tính tới bây giờ. V3 bất quy tắc.' },
          { t: 'I [[sent]] (send) Ed three emails last week but he [[hasn’t replied|has not replied]] (not reply) to any of them yet.',
            h: ['“last week” = đã kết thúc.', '“yet” + phủ định: tới giờ vẫn chưa.'] },
          { t: '[[Did you learn]] (you / learn) to play chess when you were a child?', h: '“when you were a child” = thời điểm đã qua. Câu hỏi.' },
          { t: 'I [[bought]] (buy) this bicycle five years ago and I [[have used|’ve used|’ve been using|have been using]] (use) it every day since then.',
            h: ['“ago” → thời điểm đã qua. Bất quy tắc.', '“since then” → kéo dài tới bây giờ.'] },
          { t: 'How long [[have you had]] (you / have) that bad {{cough}}?', h: '“How long” + vẫn còn ho. Câu hỏi.' },
          { t: 'The train [[has just arrived|’s just arrived]] (just arrive), so hurry and you might catch it.', h: 'Vừa mới xảy ra. Nhớ vị trí của “just”.' },
          { t: 'I [[have never seen|’ve never seen]] (never see) such a beautiful {{rainbow}} before.', h: 'Trải nghiệm tới giờ, có “before” cuối câu. Nhớ vị trí của “never”.' },
          { t: 'I [[dreamt|dreamed]] (dream) about a beautiful {{desert island}} last night.', h: '“last night” = đã kết thúc.' },
          { t: 'On Sunday we [[met]] (meet) outside the cinema as usual.', h: 'Một ngày cụ thể đã qua. Bất quy tắc.' },
          { t: 'When [[did you get]] (you / get) that jacket? I [[haven’t noticed|have not noticed]] (not notice) it before.',
            h: ['Hỏi “When” → thời điểm đã qua.', 'Tới giờ chưa để ý, có “before” cuối câu.'] },
        ] },

      /* Bài 4 (Grammar ex 3) – lỗi của thí sinh thật: chọn dạng đúng */
      { id: 'g3', type: 'list',
        title: 'Choose the correct verb forms',
        how: 'These sentences were written by Cambridge First candidates. Choose the correct verb forms.',
        items: [
          { t: 'I think that my friend Andrew ((has worked/*has been working)) too hard recently and needs a rest.', h: 'Nhấn mạnh quá trình (nên giờ mới cần nghỉ).' },
          { t: 'I ((have been working/*worked)) with children when I was at university.', h: '“when I was at university” = đã qua.' },
          { t: 'How many times ((*have you eaten/have you been eating)) Japanese food?', h: '“How many times” → hỏi số lần.' },
          { t: 'Since I left school in the summer I ((*have been doing/have done)) a holiday job.', h: 'Việc làm thêm kéo dài từ hè tới giờ, vẫn đang làm.' },
          { t: 'Two years ago I ((*did/have done)) a course in {{coaching}} basketball.', h: '“ago” → thời điểm đã qua.' },
          { t: 'I am so happy to receive your {{invitation}}. I ((have waited/*have been waiting)) for it for ages!', h: 'Nhấn mạnh việc chờ đợi kéo dài “for ages”.' },
        ] },

      /* Bài 5 (Grammar ex 4) – thư của Richard: tự nghĩ động từ phù hợp */
      { id: 'g4', type: 'text',
        title: 'Hi from Richard in Spain',
        how: 'Fill in the gaps with suitable verbs in the present perfect or the past simple.',
        paras: [
          { t: '<span class="exv">I’ve been</span> here in Spain for two weeks now and I’m having a great time. When I [[arrived|landed]] at the airport I [[felt|was|got]] very lonely. But I [[have already made|’ve already made|’ve already met|have already met|’ve already found|have already found]] (already) some friends and I’m staying with a very nice family. They [[took|drove]] me to the seaside last weekend and we [[went|swam]] in the sea. I really [[enjoyed|loved|liked]] it.',
            h: ['Tới sân bay lúc nào? Đã qua. Một động từ “đến nơi”.', 'Cảm thấy thế nào lúc đó (đã qua).', 'Có “already”: tới giờ đã có bạn. Động từ đi với “friends”.', '“last weekend” = đã qua. Gia đình đưa / chở cậu ấy đi.', 'Đã qua. Làm gì “in the sea”?', 'Đã qua. Cảm xúc về chuyến đi.'] },
          { t: 'I [[have learnt|’ve learnt|’ve learned|have learned|’ve picked up|have picked up]] some Spanish but I [[haven’t been|have not been|haven’t gone|have not gone]] (not) to any language classes yet – they start next week.',
            h: ['Tới giờ đã biết thêm chút tiếng Tây Ban Nha.', '“yet” + phủ định; đi tới lớp học.'] },
          { t: 'It’s now midnight and I need to go to bed as I [[have had|’ve had]] a very busy day. I [[went]] shopping this morning and I [[played]] football this afternoon.',
            h: ['Hôm nay (vừa hết) – kết quả: mệt, cần ngủ.', 'Bây giờ là nửa đêm → “this morning” đã kết thúc.', '“this afternoon” cũng đã kết thúc.'] },
        ] },

      /* Bài 6 (Grammar ex 5) – hội thoại ở câu lạc bộ tennis */
      { id: 'g5', type: 'text',
        title: 'At the sports club',
        how: 'Read the conversation. Choose the correct verb forms.',
        paras: [
          { t: '<b>Anna:</b> Excuse me. <span class="exv">We’ve been waiting</span> to play tennis since 10.30. It must be our {{turn}} now.' },
          { t: '<b>Tim:</b> I don’t think so.' },
          { t: '<b>Anna:</b> ((We’ve stood/*We’ve been standing)) here {{patiently}} watching you and it’s time for you to stop. How long ((have you played/*have you been playing))?',
            h: ['Nhấn mạnh việc đứng chờ kéo dài.', 'Hỏi “How long” → quá trình.'] },
          { t: '<b>Tim:</b> Since about 9.30. ((*We’ve played/We’ve been playing)) two matches so far this morning and ((*we haven’t finished/we haven’t been finishing)) the third yet. You’ll have to wait or do something else.',
            h: ['Có con số: “two matches” → kết quả.', '“yet” + chưa xong.'] },
          { t: '<b>Anna:</b> But ((you’ve played/*you’ve been playing)) for more than two hours and it’s our turn now.', h: '“for more than two hours” → nhấn mạnh thời gian kéo dài.' },
          { t: '<b>Tim:</b> I said you’ll have to wait.' },
          { t: '<b>Anna:</b> We’re tired of waiting and we haven’t got anything to do. ((*We’ve read/We’ve been reading)) the magazines we brought with us.', h: 'Đọc xong hết rồi (nên không còn gì làm) → kết quả.' },
          { t: '<b>Tim:</b> Why don’t you do something else? ((*Have you tried/Have you been trying)) the swimming pool?', h: 'Hỏi trải nghiệm: đã thử bao giờ chưa.' },
          { t: '<b>Anna:</b> We don’t want to swim, we want to play tennis.' },
          { t: '<b>Tim:</b> Well, I always play on a Saturday morning. Anyway, ((*we’ve already started/we’ve already been starting)) the third match.', h: '“start” là việc xảy ra trong chốc lát, đã xong.' },
          { t: '<b>Anna:</b> Oh well, it looks like we’ve got no choice, but ((*we’ve booked/we’ve been booking)) for next Saturday so you’ll be unlucky then.', h: 'Đặt sân xong rồi → kết quả.' },
        ] },

      /* Bài 7 – Exam practice: Reading and Use of English Part 7 (A–D) */
      { id: 'rue7', type: 'list', part: 'Exam practice', ai: 'u3-clothes',
        title: 'Reading and Use of English Part 7: Me and my clothes',
        how: 'Read the article about four people and their clothes. For questions 1–10, choose from the people (A–D). The people may be chosen more than once.',
        tip: 'There is at least one answer for each person. If one person has no answers, check again.',
        sents: [
          '<strong>Paula, a clothes designer</strong><br>When you’re young you can {{get away with}} cheap clothes, though I think I had {{expensive tastes}} even then. In fact I’ve always spent a lot on clothes and I’ve always loved what they can do for you but I never {{anticipate|anticipated}} making money from them. At one point when I didn’t have a job my husband said, ‘Surely you must be able to make something’. That was the kick I needed to get me started. I’m mad about {{swimsuits}}. Because I make my own clothes, I’m always thinking about changing a {{collar}} on something or changing a {{fabric}}, but because I don’t make swimsuits they’re free from all that. I have several. People take one on holiday and think that’s enough, yet they wouldn’t dream of wearing the same trousers day after day. I don’t understand that.',
          '<strong>Len, a businessman</strong><br>I’ve enjoyed motorbikes since I was 16. But for a long time I didn’t own one; I rode my brother’s instead. Then about two years ago I bought one. I thought: if I don’t get one now, I never will. I always walked to work every morning until I got the motorbike, but now I ride there most days. I bought a leather jacket as a solution to the problem of needing to wear a suit to work and wanting to come in by bike. It would be impossible to be changing all the time. When I was younger I rode a bike several times without a {{helmet}}. That was in parts of the United States where it wasn’t {{compulsory}}, but it’s {{madness}}. There’s enough risk on a bike without adding more.',
          '<strong>Marion, a singer</strong><br>When I was in {{a musical}} I wore wonderful skirts made by a designer but they were incredibly heavy, and during the first performance I fell over twice on stage dancing in them. That hasn’t happened to me again because I know now that you need much lighter clothes to dance in. A little while after that, I was singing at a friend’s wedding so I asked the same designer to make a really {{stunning}} dress for me. I’ve worn it just a few times since then – to {{awards ceremonies}} – but I feel great in it. My career’s never been {{structured}}. Perhaps it should have been but I’m {{hopeless}} at pushing myself. I went to the United States when a film I was in, <i>Enchanted April</i>, was really big but I never dreamed of hiring a {{publicist}} or anything. I suppose one measure of success was when I did my first TV {{advert}} and I went into the sort of shop I’d always been scared to go into before and bought something without looking at the price. That just wasn’t like me.',
          '<strong>Tom, chief executive of a charity</strong><br>I worked as a lawyer until I was in my forties but I’ve been director of a {{charity}} for ten years now. I’m out two or three nights a week at dinners to {{raise money}}. It goes with a job like this and it’s fun too. I wear a suit and tie to most events. They’re a kind of uniform, which is helpful because I’m not naturally a {{stylish}} dresser. I like to feel comfortable and fit in, and this way I’m not {{conscious}} of my appearance. If I was, I’d probably be {{horrendously}} shy. One of my big mistakes in my early days was to make a speech that was too serious. People said afterwards that it was very powerful but that wasn’t what I’d intended. If you’re too serious in my kind of business it {{put off|puts people off}}.',
        ],
        items: [
          { t: 'Which person thinks people don’t give enough importance to one kind of clothing? ((*A/B/C/D))', h: 'Ai nói người ta đi nghỉ chỉ mang MỘT bộ đồ bơi?' },
          { t: 'Which person learned something after an experience with some clothing? ((A/B/*C/D))', h: 'Ai bị ngã trên sân khấu và giờ đã biết cần mặc gì?' },
          { t: 'Which person made a decision to buy something they had always wanted? ((A/*B/C/D))', h: '“if I don’t get one now, I never will”.' },
          { t: 'Which person is happy with the social requirements of their job? ((A/B/C/*D))', h: 'Ai phải đi ăn tối nhiều buổi vì công việc và thấy vui?' },
          { t: 'Which person admits not giving importance to {{self-promotion}}? ((A/B/*C/D))', h: 'Ai chưa bao giờ nghĩ tới việc thuê người quảng bá cho mình?' },
          { t: 'Which person chooses clothes so as not to draw attention to themselves? ((A/B/C/*D))', h: 'Ai mặc vest như đồng phục để “fit in”?' },
          { t: 'Which person did something {{out of character}}? ((A/B/*C/D))', h: '“That just wasn’t like me.”' },
          { t: 'Which person never expected to go into their present {{line of business}}? ((*A/B/C/D))', h: 'Ai chưa bao giờ nghĩ sẽ kiếm tiền từ quần áo?' },
          { t: 'Which person mentions circumstances in which it is important to keep a sense of humour? ((A/B/C/*D))', h: 'Ai từng mắc lỗi vì bài phát biểu quá nghiêm túc?' },
          { t: 'Which person no longer does something which they now consider foolish? ((A/*B/C/D))', h: 'Ai từng đi xe không đội mũ bảo hiểm và giờ cho đó là điên rồ?' },
        ] },

      /* Bài 8 – Grammar focus task (từ bài đọc) */
      { id: 'gft', type: 'list', side: true,
        title: 'Grammar focus: from the article',
        how: 'Complete these extracts from the article with the present perfect or past simple form of the verbs in the box.',
        box: ['anticipate', 'be', 'be', 'buy', 'enjoy', 'fall', 'get', 'happen', 'own', '~spend', 'walk', 'wear', 'work'],
        items: [
          { t: '<span class="exv">I’ve always spent</span> (always) a lot on clothes but I never [[anticipated]] making money from them.', h: 'Chuyện trong quá khứ, giờ cô ấy đã làm nghề này.' },
          { t: 'I [[have enjoyed|’ve enjoyed]] motorbikes since I was 16. But for a long time I [[didn’t own|did not own]] (not) one. Then about two years ago I [[bought]] one.',
            h: ['“since I was 16” → tới bây giờ.', 'Khoảng thời gian đã qua (giờ anh ấy có xe rồi).', '“ago” → đã qua.'] },
          { t: 'I always [[walked]] to work every morning until I [[got]] the motorbike, but now I ride there most days.', h: ['Thói quen cũ, giờ không còn.', 'Mốc đã qua.'] },
          { t: 'During the first performance, I [[fell]] over twice on stage dancing in them. That [[hasn’t happened|has not happened]] (not) to me again.',
            h: ['Một buổi diễn đã qua. Bất quy tắc.', 'Từ đó tới giờ chưa xảy ra lại.'] },
          { t: 'I [[have worn|’ve worn]] it just a few times since then.', h: '“since then” → tới bây giờ. V3 bất quy tắc.' },
          { t: 'I [[worked]] as a lawyer until I [[was]] in my forties but I [[have been|’ve been]] director of a charity for ten years now.',
            h: ['Công việc cũ, đã kết thúc.', 'Tuổi lúc đó (đã qua).', '“for ten years now” → vẫn đang làm.'] },
        ] },
    ],
  }, {
  /* ===================== TUẦN 3 · bài 2 – Vocabulary Unit 27 ===================== */
    kind: 'Vocabulary', icon: '🎵', code: 'Unit 27', title: 'Sound waves',
    // chép vở: 14 từ chính + 6 từ là đáp án (hiện sau khi nộp) = 20 từ
    newWords: ['choir', 'conductor', 'orchestra', 'rhythm', 'beat', 'tune', 'catchy', 'sing in tune',
      'bang', 'bark', 'smash', 'sneeze', 'snore', 'splash'],
    newWordsAfter: ['composer', 'lyrics', 'album', 'tracks (songs)', 'cover version', 'harmonies'],
    ex: [
      /* Bài 1 (1.1) – từ khác nhóm */
      { id: 's11', type: 'list',
        title: 'Odd one out',
        how: 'Which is the odd one out in each group? Tap it.',
        items: [
          { t: '((choir/*composer/conductor/guitarist/orchestra))', h: 'Bốn từ là người / nhóm BIỂU DIỄN nhạc. Một từ là người VIẾT nhạc.' },
          { t: '((beat/lyrics/rhythm/*chapter/tune))', h: 'Bốn từ nói về bài hát, một từ nói về sách.' },
        ] },

      /* Bài 2 (1.3) – nghe, điền lời của người phụ nữ (bỏ 1.2) */
      { id: 's13', type: 'list', track: 'u27-music',
        title: 'Listening: a musical life',
        how: 'Listen to a woman talking about music. Complete her sentences with her exact words.',
        examples: [ 'I’ve always been able to [[sing in tune]].' ],
        items: [
          { t: 'The rest of us [[have always counted it among|’ve always counted it among]] our hobbies.', h: 'Nghe câu thứ 2: “…always counted it…”. 5 từ.' },
          { t: 'I [[got to quite a high standard|got to a high standard]] in cello and violin.', h: 'Đạt tới trình độ khá cao. Bắt đầu bằng “got to…”.' },
          { t: 'When I was at school, I [[sang solo]] in the school choir.', h: 'Hát một mình (không cùng cả dàn). 2 từ.' },
          { t: 'I [[sometimes make a special trip|make a special trip]] with a friend.', h: 'Thỉnh thoảng cô ấy cất công đi xem hoà nhạc. Có từ “trip”.' },
          { t: 'I’ve [[always got something playing|got something playing]] in the car, or else I have [[my headphones on|headphones on]].',
            h: ['Trong xe lúc nào cũng có nhạc đang phát.', 'Hoặc là đeo tai nghe.'] },
        ] },

      /* Bài 3 (2.1) – loại nhạc ↔ bài review */
      { id: 's21', type: 'list', ai: 'u27-band',
        title: 'Music reviews',
        how: 'Read the music reviews (A–D). Which review is about each type of music?',
        sents: [
          'Having produced an <strong>album</strong> of African rumba tunes, the group have turned to Cuba for {{inspiration}}. But instead of using the original <strong>lyrics</strong>, they’ve added their own. The rhythm and lead guitars and the variety of {{arrangements}} effectively maintain interest. A brilliant addition to their {{repertoire}}.',
          'This album is built around the work of {{legendary}} <strong>composers</strong> Andersson and Ulvaeus, whose songs defined much of 20th century music. Yet their <strong>fans</strong> may be surprised by these arrangements. <strong>Old favourites</strong> with catchy tunes from the 1970s and 1980s are effortlessly transformed into the band’s own <strong>distinctive style</strong> with some very pleasing <strong>harmonies</strong>. Buy this one for your collection!',
          'This is much better than their first album, and nothing here is a <strong>cover version</strong>. Some of the <strong>tracks</strong> feature heavy metal guitar solos, and the drums are alive with rhythm. A marvellous album that gets better with every listening.',
          'This is an album of Argentinian {{chamber songs}}, written in the early 1900s, and {{exquisitely}} accompanied by violins. There’s everything here, from a beautiful <strong>duet</strong> to a passionate tango. It’s all superbly recorded and packaged with an imagination and care that do the designers credit. Fantastic.',
        ],
        items: [
          { t: 'rock ((A/B/*C/D))', h: 'Review nào nói về guitar heavy metal và trống?' },
          { t: 'pop ((A/*B/C/D))', h: 'Review nào nói về các bài hit những năm 1970–1980?' },
          { t: 'classical ((A/B/C/*D))', h: 'Review nào nói về đàn violin và nhạc thính phòng?' },
          { t: 'world music ((*A/B/C/D))', h: 'Review nào nói về nhạc châu Phi và Cuba?' },
        ] },

      /* Bài 4 (2.2) – từ in đậm ↔ định nghĩa (kéo thả) */
      { id: 's22', type: 'list', drag: true,
        only: ['harmonies', 'album', 'composers', 'tracks', 'cover version', 'distinctive style', 'fans', 'old favourites', 'lyrics'],
        title: 'Music words',
        how: 'Look at the words in bold in the reviews. Which word matches each definition?',
        box: ['~duet', 'album', 'composers', 'cover version', 'distinctive style', 'fans', 'harmonies', 'lyrics', 'old favourites', 'tracks'],
        examples: [ 'a song sung by two people → [[duet]]' ],
        items: [
          { t: 'a combination of voices singing together in tune → [[harmonies]]', h: 'Nhiều giọng hát hoà vào nhau (review B).' },
          { t: 'a collection of recordings → [[album]]', h: 'Từ xuất hiện ngay câu đầu review A.' },
          { t: 'people who write music → [[composers]]', h: 'Andersson và Ulvaeus là những người này (review B).' },
          { t: 'individual recorded songs → [[tracks]]', h: 'Từng bài trong album (review C).' },
          { t: 'a re-recording of another musician’s song → [[cover version]]', h: 'Hát lại bài của người khác (review C).' },
          { t: 'the special way someone does something → [[distinctive style]]', h: 'Cách làm riêng, rất đặc trưng (review B).' },
          { t: 'people who are really keen on a particular singer or group → [[fans]]', h: 'Người hâm mộ (review B).' },
          { t: 'familiar songs that everyone likes → [[old favourites]]', h: 'Những bài cũ ai cũng thích (review B).' },
          { t: 'the words written for a song → [[lyrics]]', h: 'Lời của bài hát (review A).' },
        ] },

      /* Bài 5 (3.1) – nghe 4 người nói về 4 loại nhạc */
      { id: 's31', type: 'list', track: 'u27-styles',
        title: 'Listening: four kinds of music',
        how: 'Listen to four people describing different kinds of music. Which type is each person describing?',
        items: [
          { t: 'Speaker 1 ((jazz/folk/*rock ’n’ roll/country and western))', h: 'Elvis Presley, nhảy, những năm 1950.' },
          { t: 'Speaker 2 ((*jazz/folk/rock ’n’ roll/country and western))', h: 'Saxophone, New Orleans.' },
          { t: 'Speaker 3 ((jazz/folk/rock ’n’ roll/*country and western))', h: 'Texas, Johnny Cash, bài hát kể chuyện.' },
          { t: 'Speaker 4 ((jazz/*folk/rock ’n’ roll/country and western))', h: 'Bài hát truyền thống của các vùng, khán giả hát theo.' },
        ] },

      /* Bài 6 (4.1) – nghe âm thanh (kéo thả) */
      { id: 's41', type: 'list', drag: true, track: 'u27-sounds',
        only: ['bang', 'smash', 'sneeze', 'snore', 'splash', 'tap', 'whistle'],
        title: 'What’s that sound?',
        how: 'Listen to eight sounds. Which word is each sound?',
        box: ['bang', '~bark', 'smash', 'sneeze', 'snore', 'splash', 'tap', 'whistle'],
        examples: [ 'Sound 1 → [[bark]]' ],
        items: [
          { t: 'Sound 2 → [[whistle]]', h: 'Tiếng huýt sáo.' },
          { t: 'Sound 3 → [[tap]]', h: 'Tiếng gõ nhẹ, nhiều lần.' },
          { t: 'Sound 4 → [[sneeze]]', h: '“Achoo!”' },
          { t: 'Sound 5 → [[snore]]', h: 'Tiếng của người đang ngủ say.' },
          { t: 'Sound 6 → [[bang]]', h: 'Một tiếng nổ / đập rất to.' },
          { t: 'Sound 7 → [[splash]]', h: 'Tiếng nước.' },
          { t: 'Sound 8 → [[smash]]', h: 'Tiếng đồ vỡ.' },
        ] },

      /* Bài 7 (4.2) – ghép nửa câu 1–8 với A–H (kéo thả) */
      { id: 's42', type: 'list', drag: true,
        title: 'Sounds in sentences',
        how: 'Make sentences: match the beginnings with the endings (A–H).',
        sents: [
          'it whistled through the {{cracks}} in the old front door.',
          'that I started to sneeze almost as soon as I arrived.',
          'with a loud bang that made everybody jump.',
          'and barked out instructions to the students.',
          'and I heard my dad tapping his foot to the beat.',
          'because my brother snored so much.',
          'there was an impressive splash.',
          'and it made a terrible noise as it smashed.',
        ],
        examples: [ 'It was really difficult to sleep → [[F]]' ],
        items: [
          { t: 'There was so much dust in the house → [[B]]', h: 'Bụi nhiều thì người ta hay làm gì?' },
          { t: 'As Peter fell head first into the {{pond}} → [[G]]', h: 'Rơi xuống nước thì có tiếng gì?' },
          { t: 'I knocked over the enormous {{vase}} → [[H]]', h: 'Bình hoa rơi xuống thì sao?' },
          { t: 'The sports instructor was very strict → [[D]]', h: 'Người nghiêm khắc ra lệnh như thế nào?' },
          { t: 'When the wind blew → [[A]]', h: 'Gió thổi qua khe cửa.' },
          { t: 'The tune was very {{catchy}} → [[E]]', h: 'Nhạc bắt tai thì người nghe gõ chân theo.' },
          { t: 'The door {{slammed}} shut → [[C]]', h: 'Cửa đóng sầm thì phát ra tiếng gì?' },
        ] },

      /* Bài 8 – Exam practice: Reading and Use of English Part 2 (không lấy Writing) */
      { id: 'rue2', type: 'text', part: 'Exam practice',
        title: 'Reading and Use of English Part 2: Music and its effect on children',
        how: 'Read the text and think of the word which best fits each gap. Use only ONE word in each gap. There is an example at the beginning (0).',
        tip: 'Read the whole text first. Then look at the words just before and after each gap.',
        paras: [
          { t: 'For all children, music provides an obvious opportunity for both self-expression <span class="exv">and</span> creativity. But researchers have now also shown that a strong musical education provides so [[much]] more. For example, music develops {{self-discipline}}: the child who {{devote|devotes}} time to practising [[each|every]] day is known to develop similar habits [[in]] relation to other subjects as well. Organisational skills increase and the child learns [[what]] is needed to be ‘good’ at something. In addition, band or choir members learn the importance of being a {{reliable}} member of a group and becoming a true team player, and [[not]] necessarily always ‘the star’.',
            h: ['“so … more” = nhiều hơn rất nhiều (không đếm được).', 'Ngày nào cũng tập: “… day”.', 'Cụm cố định: “… relation to” = liên quan tới.', 'Đứa trẻ học được ĐIỀU cần có để giỏi = “the thing that”.', 'Không nhất thiết lúc nào cũng là ngôi sao: từ phủ định.'] },
          { t: 'Scientists have also discovered that learning to read music or play a musical instrument develops higher thinking skills. Any child [[who|that]] is skilled at music also {{excel|excels}} in problem-solving, evaluation and analysis. The part of the brain used to read music is the same [[as]] the area used in mathematical thinking. This explains [[why]] so many {{capable}} musicians are also good at maths.',
            h: ['Đại từ quan hệ chỉ người.', '“the same … ” = giống như.', 'Giải thích LÝ DO.'] },
        ] },
    ],
  }],

  /* ===================== TUẦN 4 · bài 1 – Grammar Unit 4 (soạn trước 12/12, CHƯA mở: cô hẹn ngày thì thêm OPEN_DATES) ===================== */
  4: [{
    kind: 'Grammar', icon: '📘', code: 'Unit 4', title: 'Past perfect',
    copy: false,
    // 12/12 cô: chế độ chơi từng câu giống lớp MS Foundation (bài nghe nguyên bộ = 1 màn), đề bài ngắn kiểu MS
    quest: true,
    newWords: ['ceiling', 'faint', 'held up', 'carpentry', 'cupboard', 'thief',
      'suburban', 'detached', 'driveway', 'hedge', 'deserted', 'sceptical', 'genuine', 'ajar', 'scattered'],
    // Ô Grammar đặt SAU 2 bài nghe mở đầu. Ví dụ KHÔNG trùng câu / động từ trong bài tập.
    grammarAfter: 2,
    grammar: `
      <h4>1. Quá khứ hoàn thành (Past perfect simple)</h4>
      <p class="fml">(+) had + V3 &nbsp;·&nbsp; (−) hadn’t + V3 &nbsp;·&nbsp; (?) Had … + V3?</p>
      <ul>
        <li>Đang kể chuyện quá khứ, muốn nói việc xảy ra <b>TRƯỚC</b> đó: <i>When we got to the station, the train <b>had left</b>.</i> (tàu đi trước, mình tới sau)</li>
        <li>Hay đi với <i>when, after, before, by the time, as soon as</i>: <i>By the time the film started, we<b>’d eaten</b> all the popcorn.</i></li>
        <li><i>just, already, ever, never</i> đứng giữa <b>had</b> và V3: <i>She<b>’d never tried</b> sushi before that trip.</i></li>
        <li>⚠ Hai việc <b>nối tiếp ngay</b> (việc 1 gây ra việc 2) → quá khứ đơn cả hai: <i>When the alarm rang, everyone ran outside.</i></li>
        <li>So sánh: <i>When Mum came in, I <b>turned off</b> the TV.</i> (mẹ vào rồi mới tắt) ≠ <i>When Mum came in, I<b>’d turned off</b> the TV.</i> (tắt từ trước)</li>
      </ul>
      <h4>2. Quá khứ hoàn thành tiếp diễn (Past perfect continuous)</h4>
      <p class="fml">had been + V-ing</p>
      <ul>
        <li>Nhấn mạnh <b>quá trình, bao lâu</b> tới một mốc quá khứ: <i>Her eyes were red because she<b>’d been crying</b>.</i> · <i>We<b>’d been walking</b> for three hours when it started to rain.</i></li>
        <li>Nói <b>bao nhiêu, mấy lần</b> → dạng thường: <i>We<b>’d walked</b> 15 km when it started to rain.</i></li>
        <li>⚠ Động từ trạng thái (<i>know, believe, want, own…</i>) không dùng -ing: <i>I<b>’d known</b> him for years.</i> (không nói <s>had been knowing</s>)</li>
      </ul>`,
    ex: [
      /* Bài 1 (Context listening 1–2; bỏ bước đoán theo tranh) – nghe ý chính, nguyên bộ 1 màn */
      { id: 'l2', type: 'list', stack: true, track: 'u4-listening',
        title: 'Listen to Richard and his mother. Choose the correct answers.',
        how: '👉 Tap ▶ and listen to the whole conversation. Then answer all 3 questions.',
        items: [
          { t: 'How has Richard spent the weekend? ((A. He has been out with his friends./*B. He has been painting his room./C. He has been doing his homework all weekend.))', h: 'Nghe câu trả lời đầu tiên của Richard: “I’ve been…”.' },
          { t: 'How does his mother feel? Why? ((A. Happy, because the room looks great./B. Tired, because she has done all the shopping./*C. Angry, because there is paint on the carpet.))', h: 'Mẹ nói: “But look at the…!”.' },
          { t: 'What else has Richard done? ((A. He has bought his mother some posters./B. He has cooked dinner for his mother./*C. He has painted his mother’s room too.))', h: 'Nghe đoạn cuối: “It was supposed to be a surprise…”.' },
        ] },

      /* Bài 2 (Context listening 3) – 12/12 cô: dictation TỪNG CÂU, mỗi câu 1 file audio (u4-d1…5 cắt từ u4-listening) */
      { id: 'l3', type: 'list',
        title: 'Dictation: listen and type the missing words.',
        how: '👉 Tap ▶ to hear the sentence. Listen as many times as you like. Use short forms: <b>’d</b> = had.',
        items: [
          { snd: 'u4-d1', t: 'Richard: “I’d done the {{ceiling}}, and I [[’d painted|had painted]] one wall when I [[ran out of]] paint.”', h: ['Sơn xong 1 bức tường TRƯỚC khi hết sơn. 2 từ (’d + V3).', 'Hết (sơn) – cụm 3 từ.'] },
          { snd: 'u4-d2', t: 'Richard: “And yesterday afternoon I [[was]] bored.”', h: 'Mốc chính của câu chuyện. 1 từ.' },
          { snd: 'u4-d3', t: 'Richard: “I [[’d been|had been]] to town for a few hours – you know, round the centre.”', h: 'Đi phố TRƯỚC lúc thấy chán. 2 từ.' },
          { snd: 'u4-d4', t: 'Richard: “I [[’d done|had done]] the shopping – everything on your list – and I [[’d finished|had finished]] all my homework.”', h: ['Đi chợ xong TRƯỚC lúc thấy chán. 2 từ.', 'Làm xong bài TRƯỚC đó. 2 từ.'] },
          { snd: 'u4-d5', t: 'Mother: “I [[’d been driving|had been driving]] for only an hour when the car [[broke down]].”', h: ['Đang lái xe được một lúc (quá trình) thì có chuyện. 3 từ.', 'Xe hỏng giữa đường – cụm động từ 2 từ.'] },
        ] },

      /* Bài 3 (Grammar ex 5) – 12/12 cô: mỗi câu 1 hình minh hoạ (img/ai/u4-past-1…9, ChatGPT); bỏ ex 1–4, 6, Grammar focus */
      { id: 'g5', type: 'list', pics: [1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => 'u4-past-' + i), picWide: true,
        title: 'Put the verbs into the <b>past simple</b>, <b>past perfect</b> or <b>past perfect continuous</b>.',
        how: '👉 Look at the picture. Example: I <b>’d never ridden</b> (never ride) a bike until I <b>went</b> (go) to live in Amsterdam.',
        items: [
          { t: 'When Martin [[came]] (come) into the room, his mother nearly [[fainted]] (faint) because she [[hadn’t seen|had not seen]] (not see) him for nearly 20 years.',
            h: ['Việc chính trong câu chuyện.', 'Phản ứng ngay lúc đó.', 'Kéo dài 20 năm TRƯỚC lúc đó. “see” ở đây không dùng -ing.'] },
          { t: 'We were {{held up}} in a {{traffic jam}} so the concert [[had begun|’d begun]] (begin) by the time we [[arrived]] (arrive).',
            h: ['“by the time” → buổi hoà nhạc bắt đầu TRƯỚC. V3 bất quy tắc.', 'Mốc quá khứ.'] },
          { t: 'How long [[had you been applying]] (you / apply) for jobs when you [[got]] (get) this one?',
            h: ['“How long” tới một mốc quá khứ → quá trình. Câu hỏi.', 'Mốc quá khứ. Bất quy tắc.'] },
          { t: 'I [[didn’t see|did not see]] (not see) Lisa when I went round last night because she [[’d gone|had gone]] (go) to stay with her grandmother.',
            h: ['Chuyện tối qua (mốc chính). Phủ định.', 'Lisa đã đi TRƯỚC lúc mình tới.'] },
          { t: 'I [[’d been driving|had been driving]] (drive) for about four hours when I [[realised|realized]] (realise) that I was completely lost.',
            h: ['“for about four hours” tới lúc nhận ra → quá trình.', 'Mốc quá khứ.'] },
          { t: 'When I [[went]] (go) into the room, everyone [[stopped]] (stop) talking and [[looked]] (look) at me.',
            h: ['Việc 1.', 'Xảy ra NGAY sau khi mình bước vào.', 'Cũng ngay sau đó.'] },
          { t: 'After he [[’d washed|had washed|washed]] (wash) his clothes, he [[hung]] (hang) them outside to dry.',
            h: ['Giặt xong TRƯỚC.', 'Phơi đồ – quá khứ bất quy tắc.'] },
          { t: 'The manager was shocked when he [[discovered]] (discover) that Jane was a {{thief}}. Up until then, he [[’d believed|had believed]] (believe) that she was completely honest.',
            h: ['Mốc chính của câu chuyện.', '“Up until then” + động từ trạng thái.'] },
          { t: '[[Had you ever done]] (you / ever do) any {{carpentry}} before you [[built]] (build) that {{cupboard}}?',
            h: ['Hỏi trải nghiệm TRƯỚC một mốc quá khứ. Nhớ vị trí của “ever”.', 'Mốc quá khứ. Bất quy tắc.'] },
        ] },

      /* Bài 4 – Exam practice: Reading and Use of English Part 5. 12/12 cô: bài đọc + câu hỏi song song (split), mỗi bên tự cuộn */
      { id: 'rue5', type: 'list', stack: true, split: true, part: 'Exam practice',
        title: 'Reading Part 5: read the story. Choose A, B, C or D.',
        how: '👉 The questions follow the order of the story. Scroll the story to find the answer.',
        passage: [
          '<b>¶1</b> Falicon Park was a typical English {{suburban}} road, some fifty years old. The individuality of the properties had increased over the years as {{successive}} owners had remodelled and added to their homes. Garages had been converted into kitchen extensions and lawns had become parking spaces while adventurous gardeners had experimented with rocks and olive trees or palm trees. About halfway along the southern side of the road was number 18. It was a {{detached}} house, double-fronted. The paintwork was in good order although it was not fresh. The concrete {{driveway}} was scarred with cracks and oil stains, and the space for parking had been extended with gravel. A yew {{hedge}} straggled across in front of the gravelled area. The curtains were firmly closed and the windows too. The place had an unloved air, unlike the majority of its neighbours.',
          '<b>¶2</b> It was a quiet morning. About eleven o’clock, a car drew up outside number 18. It was a grey saloon, not very new, not very clean. There were two men in it. They had an air of determination about them, with a hint of aggression. They could have been {{debt-collectors}}. The driver got out and walked to the front door. He rang the bell. It echoed and re-echoed inside the house. No one opened the door. The air was still and the house seemed {{deserted}}. The man took out his phone and called a number. He listened, then turned away from the house, went back to the car and drove away.',
          '<b>¶3</b> Around midday the sky clouded over and a nippy little wind started. The children who had been playing a fairly unenthusiastic game of football around various parked cars therefore decided at that point to take themselves off to see if the weekend sport had begun on television.',
          '<b>¶4</b> The street was almost empty when a large dark green van parked outside number 18 and three men in matching fleeces got out. The tallest of them approached a woman working in the garden of number 20 and asked her if she had a water meter. ‘We’ve had a report that there may be a leak round here,’ he explained.',
          '<b>¶5</b> The woman at number 20 was no doubt {{mindful}} of a crime prevention {{circular}} she had received very recently and said that she would expect them to know whether she had a water meter if they were {{genuine}} employees of the water company. The tall man from the van showed a card to the {{sceptical}} woman, which seemed to satisfy her. She went into her house and <u>left them to it</u>. The three men busied themselves in the driveway of number 18. They raised a {{manhole cover}}, then one man got a toolbox from the van, went round the side of the house and into the back garden. After a few minutes the front door opened and he appeared at it, signalling to his colleagues. The tall man closed the manhole cover, took another toolbox from the van and went to the doorstep. He glanced around, then he also entered the house, leaving the front door {{ajar}}. The third man reversed the van into the driveway.',
          '<b>¶6</b> Suddenly, the two men came running out of the house and <u>scrambled</u> into the van as it accelerated out of the drive and disappeared up the road, narrowly missing a teenager who was sauntering across it. Ten minutes later, a police car turned sharply into Falicon Park and drew to a halt outside number 18. Two uniformed officers got out and entered the house. Someone had forced the door on a locked cupboard in the study and the police found the contents {{scattered}} on the floor and in the kitchen at the end of the hall the frosted glass in the back door had been neatly removed and placed under a bush.',
        ],
        items: [
          { t: 'Most of the houses in Falicon Park ((A. were almost identical./B. had large gardens./*C. were well looked after./D. belonged to large families.))', h: '¶1: các chủ nhà sửa sang, mở rộng nhà mình. Số 18 thì “unloved” – KHÁC đa số hàng xóm.' },
          { t: 'The writer suggests that the driver of the grey car ((A. had visited number 18 before./*B. might threaten the residents in some way./C. had been invited to call by the owner./D. was upset when no one answered the door.))', h: '¶2: hai người đàn ông trông như thế nào? Họ có thể là ai?' },
          { t: 'The children decided to go indoors because ((*A. there was a change in the weather./B. there were too many cars in the road./C. they had finished their game of football./D. they were missing the sport on television.))', h: '¶3: đọc câu đầu và từ “therefore”.' },
          { t: 'What made the woman at number 20 suspicious? ((A. She had heard a news report about thieves./B. She didn’t like the way the tall man spoke to her./*C. She was surprised to be asked about her water meter./D. She knew nothing about a leak in the area.))', h: '¶5: bà ấy nói nếu là nhân viên thật thì họ phải biết điều gì?' },
          { t: 'In ¶5, what does ‘it’ in “left them to it” refer to? ((A. the tall man’s card/B. the driveway of number 18/C. the house next door/*D. the work they had to do))', h: 'Bà ấy vào nhà, để mặc họ làm…' },
          { t: 'In ¶6, the word ‘scrambled’ is used to emphasise the fact that the men were ((A. trying not to make a noise./*B. in a great hurry./C. out of condition./D. being chased by somebody.))', h: 'Họ chạy ra, leo lên xe trong khi xe đã phóng đi.' },
        ] },
    ],
  }, {
  /* ===================== TUẦN 4 · bài 2 – Vocabulary Unit 28 ===================== */
    kind: 'Vocabulary', icon: '🎢', code: 'Unit 28', title: 'Highs and lows',
    quest: true, // 12/12 cô: làm từng câu như Grammar
    // chép vở: 10 từ chính + từ là đáp án / có trong bài (hiện sau khi nộp)
    newWords: ['ashamed', 'confident', 'disappointed', 'embarrassed', 'guilty', 'jealous', 'proud', 'upset', 'relieved', 'annoyed'],
    newWordsAfter: ['fed up', 'glad', 'scared', 'anxious', 'astonished', 'furious', 'miserable', 'terrified', 'concerned'],
    ex: [
      /* Bài 1 (1.1) – nghe Nick kể, ý chính */
      { id: 'f11', type: 'list', stack: true, track: 'u28-nick',
        title: 'Listen to Nick. Choose the correct answers.',
        how: '👉 Tap ▶ and listen to Nick’s whole story. Then answer all 3 questions.',
        items: [
          { t: 'Who came to watch Nick’s team play? Why? ((A. His parents, because it was an important match./*B. A {{sports coach|coach}} from the national team, to choose three players./C. A journalist, to write about the best young players.))', h: 'Nghe: “we were told that … was coming from the national team”.' },
          { t: 'What happened after the match? ((A. Nick had an argument with his brother./B. Nick was told he wasn’t good enough./*C. Nick tripped and broke his leg.))', h: '“I didn’t look where I was going…”.' },
          { t: 'Who will play in the youth match on Saturday? ((A. Nick – his leg will be better by then./*B. Nick’s brother – he will take Nick’s place./C. Nobody from Nick’s team.))', h: 'Nghe câu cuối cùng.' },
        ] },

      /* Bài 2 (1.2) – tích cực hay tiêu cực */
      { id: 'f12', type: 'list',
        title: 'Is each feeling <b>positive (P)</b> or <b>negative (N)</b>?',
        how: '👉 Choose P or N for each word. Example: excited → <b>P</b>',
        items: [
          { t: 'ashamed ((P/*N))', h: 'Cảm giác khi mình làm điều gì sai.' },
          { t: 'confident ((*P/N))', h: 'Tin vào khả năng của mình.' },
          { t: 'disappointed ((P/*N))', h: 'Khi mọi việc không tốt như mình mong.' },
          { t: 'embarrassed ((P/*N))', h: 'Cảm giác “quê” trước mặt người khác.' },
          { t: 'guilty ((P/*N))', h: 'Cảm giác có lỗi.' },
          { t: 'jealous ((P/*N))', h: 'Khi người khác có thứ mình muốn.' },
          { t: 'proud ((*P/N))', h: 'Khi mình (hoặc người thân) làm được việc tốt.' },
          { t: 'relaxed ((*P/N))', h: 'Thoải mái, không căng thẳng.' },
          { t: 'upset ((P/*N))', h: 'Khi có chuyện buồn xảy ra.' },
        ] },

      /* Bài 3 (1.4) – nghe phần sau câu chuyện (chọn 3). 12/12 cô bỏ 1.3 */
      { id: 'f14', type: 'list', stack: true, track: 'u28-nick2',
        title: 'Listen to the end of Nick’s story. How did he feel at the end of Saturday?',
        how: '👉 Tap ▶ and listen. Choose <b>THREE</b> words.',
        items: [
          { t: 'At the end of Saturday, Nick felt … ((*ashamed/confident/disappointed/*embarrassed/excited/*guilty/jealous/proud/relaxed/upset))', h: 'Cậu không vỗ tay, không chúc mừng em, rồi em lại tặng quà. “All I could think of was how badly I’d behaved…”' },
        ] },

      /* Bài 4 (2.1) – 12/12 cô: KHÔNG dùng thư của Tina; mỗi từ 1 câu ngữ cảnh riêng để đoán nghĩa → chọn từ đồng nghĩa */
      { id: 'f21', type: 'list',
        title: 'Guess the meaning. Choose the word that means almost the same as the <b>bold</b> word.',
        how: '👉 Read the sentence and think: how does the person feel?',
        examples: [ 'I was really <b>glad</b> when my friends phoned and invited me out. ((amazed/annoyed/depressed/frightened/*pleased/worried))' ],
        items: [
          { t: 'Nothing is going right this week. I feel so <b>fed up</b> that I just want to stay in bed all day. ((amazed/annoyed/*depressed/frightened/pleased/worried))', h: 'Buồn chán, chẳng muốn làm gì.' },
          { t: 'My little brother is <b>scared</b> of the dark, so he always sleeps with the light on. ((amazed/annoyed/depressed/*frightened/pleased/worried))', h: 'Sợ bóng tối.' },
          { t: 'Dad was really <b>angry</b> with me because I came home two hours late. ((amazed/*annoyed/depressed/frightened/pleased/worried))', h: 'Bố bực vì mình về muộn.' },
          { t: 'Mia felt <b>anxious</b> the night before the exam because she hadn’t studied enough. ((amazed/annoyed/depressed/frightened/pleased/*worried))', h: 'Lo lắng trước kỳ thi.' },
          { t: 'We were <b>surprised</b> to see snow in April – nobody had expected it! ((*amazed/annoyed/depressed/frightened/pleased/worried))', h: 'Không ai ngờ tới.' },
        ] },

      /* Bài 5 (4.1) – -ed hay -ing. 12/12 cô bỏ 2.2 */
      { id: 'f41', type: 'list',
        title: 'Choose the correct adjective: <b>-ed</b> or <b>-ing</b>?',
        how: '👉 <b>-ed</b> = how a person feels (<i>I was bored.</i>) · <b>-ing</b> = what makes you feel that way (<i>The film was boring.</i>)',
        items: [
          { t: 'I was really ((boring/*bored)) on holiday. There was nothing to do.', h: 'Tôi cảm thấy thế nào?' },
          { t: 'Last night’s show was really ((*disappointing/disappointed)) – we wasted our money.', h: 'Buổi diễn gây ra cảm giác đó.' },
          { t: 'We were very ((surprising/*surprised)) when we got to the hotel and it was closed.', h: 'Chúng tôi cảm thấy thế nào?' },
          { t: 'Tom was so ((exciting/*excited)) when he received your letter with the good news.', h: 'Tom cảm thấy thế nào?' },
          { t: 'He hated talking in public so he felt very ((worrying/*worried)) about giving a speech.', h: '“felt” → cảm giác của anh ấy.' },
          { t: 'Rahim gave me a ride on his motorbike. It was absolutely ((*terrifying/terrified)).', h: '“It” = chuyến đi xe, thứ gây ra cảm giác.' },
          { t: 'I didn’t find the holiday ((*relaxing/relaxed)) because my friend wanted us to go out all the time.', h: 'find + vật + tính từ: kỳ nghỉ gây ra cảm giác gì?' },
        ] },

      /* Bài 6 (4.2) – họ từ. 12/12 cô: dạng BẢNG (Noun / Verb / Adjectives) */
      { id: 'f42', type: 'table',
        title: 'Complete the word families.',
        how: '👉 Type the missing words in the table.',
        cols: ['Noun', 'Verb', 'Adjective<br>(-ing)', 'Adjective<br>(-ed)'],
        examples: [ ['fear', '[[frighten]]', 'frightening', 'frightened'] ],
        items: [
          { cells: ['amazement', '[[amaze]]', '[[amazing]]', '[[amazed]]'], h: ['Bỏ -ment.', 'Đuôi -ing.', 'Đuôi -ed.'] },
          { cells: ['[[embarrassment]]', '[[embarrass]]', 'embarrassing', 'embarrassed'], h: ['Danh từ đuôi -ment.', 'Bỏ đuôi -ing / -ed.'] },
          { cells: ['[[pleasure]]', '[[please]]', 'pleasing', 'pleased'], h: ['Danh từ đuôi -ure (niềm vui).', 'Bỏ đuôi -ing / -ed.'] },
          { cells: ['annoyance', '[[annoy]]', '[[annoying]]', '[[annoyed]]'], h: ['Bỏ -ance.', 'Đuôi -ing.', 'Đuôi -ed.'] },
          { cells: ['[[excitement]]', 'excite', 'exciting', 'excited'], h: 'Danh từ đuôi -ment.' },
          { cells: ['depression', '-', '[[depressing]]', '[[depressed]]'], h: ['Đuôi -ing.', 'Đuôi -ed.'] },
          { cells: ['[[anger]]', '-', 'angry', '<'], h: 'Bỏ đuôi -y; cũng đổi một chữ cái nhỏ.' },
          { cells: ['pride', '-', '[[proud]]', '<'], h: 'Cảm thấy tự hào.' },
          { cells: ['anxiety', '-', '[[anxious]]', '<'], h: 'Đuôi -ous.' },
          { cells: ['misery', '-', '[[miserable]]', '<'], h: 'Đuôi -able.' },
          { cells: ['[[jealousy]]', '-', 'jealous', '<'], h: 'Thêm đuôi -y.' },
        ] },

      /* Bài 7 – Exam practice: Listening Part 1. 12/12 cô: mỗi tình huống 1 file audio riêng (u28-q1…8, mỗi file nghe 2 lần như đề thi) */
      { id: 'lis1', type: 'list', stack: true, part: 'Exam practice',
        title: 'Listening Part 1: eight situations. Choose A, B or C.',
        how: '👉 Each question has its own recording (you hear it twice). Tap ▶, listen, then choose.',
        tip: 'Nghe từ <b>đồng nghĩa</b> với từ trong câu hỏi: câu hỏi có <i>frightening</i> → có thể nghe thấy <i>scary, terrifying</i>.',
        items: [
          { snd: 'u28-q1', t: 'You hear a woman telling a friend about a conversation she had with her parents. How did her parents feel about her news? ((A. furious that she wouldn’t complete her studies/B. astonished that she hadn’t {{consult|consulted}} them/*C. pleased that she’d made a good decision))', h: 'Cô ấy NGHĨ bố mẹ sẽ giận, nhưng thực tế họ nói gì?' },
          { snd: 'u28-q2', t: 'You hear a man talking about an activity holiday. What opinion does he give of the holiday? ((A. It was more suitable for teenagers./*B. The activities were too {{demanding}} for him./C. The teaching was disappointing.))', h: 'Người cùng tuổi ông làm tốt, giáo viên rất nhiệt tình. Vậy vấn đề là ở ai?' },
          { snd: 'u28-q3', t: 'You hear two people talking about a film. How did they react to the ending? ((A. They found it frightening./B. It took them by surprise./*C. They felt it was unclear.))', h: '“I couldn’t make out…”, “It wasn’t obvious…”.' },
          { snd: 'u28-q4', t: 'You hear a couple talking about their hotel. What are they slightly {{dissatisfied}} with? ((*A. the type of breakfast/B. the view from the room/C. the lack of entertainment))', h: 'Họ khen phòng, định đi xem phim. Bữa nào không no?' },
          { snd: 'u28-q5', t: 'You hear two friends talking about a football match. How do they feel? ((*A. concerned about the future/B. astonished at the result/C. upset at their team’s performance))', h: '“Predictable result” – và câu lạc bộ cần gì cho mùa sau?' },
          { snd: 'u28-q6', t: 'You hear a voicemail message. What problem does the boy have? ((A. He’s had all his money stolen./*B. He needs {{a lift}} to the shop./C. He needs to borrow some money.))', h: 'Cậu đủ tiền mua đồ ăn, nhưng thiếu tiền cho việc gì?' },
          { snd: 'u28-q7', t: 'You hear two people talking about a new colleague. What does the man say about her? ((A. She often misses {{deadlines}}./B. She sometimes {{lose your temper|loses her temper}}./*C. She seems {{distracted}}.))', h: '“something on her mind…”, “hard to concentrate”.' },
          { snd: 'u28-q8', t: 'You hear an actor talking about her work. What does she find most difficult about it? ((*A. doing {{publicity}} interviews/B. wearing heavy make-up/C. remembering her words))', h: '“the promotion side of my work…”.' },
        ] },
    ],
  }],

  /* ===================== TUẦN 5 · bài 1 – Grammar Unit 5 Future (1) (soạn 19/12, tự mở 26/12) ===================== */
  5: [{
    kind: 'Grammar', icon: '📘', code: 'Unit 5', title: 'Future (1)',
    copy: false,
    quest: true, // chơi từng câu như tuần 4
    // Cô 2/1/2027 (Duyệt hoi05 a): bài ≤ 30' + 8 câu ôn tuần 2–4 ở đầu + học từng từ một. Bỏ: chép chính tả câu 2, 3, 5 · hội thoại 1, 4, 5 · tranh 2, 8 (bản đủ: git 8075f06)
    learn: 'cards',
    newWords: ['conference', 'youth hostel', 'purse', 'ferry',
      'field trip', 'tutor', 'rural', 'remote', 'cliff', 'repellent', 'accommodation'],
    wordEx: {
      'conference': 'Two hundred doctors went to the conference in Hà Nội.',
      'youth hostel': 'A bed in a youth hostel is much cheaper than a hotel room.',
      'purse': 'She opened her purse and took out some coins.',
      'ferry': 'We took the ferry to Phú Quốc island.',
      'field trip': 'Our class went on a field trip to Cúc Phương forest.',
      'tutor': 'My tutor helps me with maths on Mondays.',
      'rural': 'Life is quiet in rural areas.',
      'remote': 'They live in a remote village, far from any town.',
      'cliff': 'Don’t stand too near the edge of the cliff!',
      'repellent': 'Put on some insect repellent, or you’ll get bitten.',
      'accommodation': 'We found cheap accommodation near the beach.',
    },
    // Ô Grammar đặt SAU phần ôn + 2 bài nghe mở đầu. Ví dụ KHÔNG trùng câu / động từ trong bài tập.
    grammarAfter: 2,
    grammar: `
      <h4>1. Hiện tại đơn → lịch trình, thời gian biểu</h4>
      <ul>
        <li>Giờ tàu xe, phim, lớp học, trận đấu… đã in trên lịch: <i>The museum <b>opens</b> at 9 tomorrow.</i> · <i>Our English course <b>finishes</b> next Friday.</i></li>
      </ul>
      <h4>2. Hiện tại tiếp diễn → kế hoạch ĐÃ sắp xếp</h4>
      <p class="fml">am / is / are + V-ing</p>
      <ul>
        <li>Đã hẹn, đã đặt vé, đã lên lịch với người khác: <i>I<b>’m meeting</b> Lan at the café tonight.</i> · <i>What <b>are</b> you <b>doing</b> on Sunday?</i></li>
      </ul>
      <h4>3. will + V</h4>
      <p class="fml">(+) will / ’ll + V &nbsp;·&nbsp; (−) won’t + V &nbsp;·&nbsp; (?) Will … + V?</p>
      <ul>
        <li><b>Quyết định ngay lúc nói</b>: <i>The phone’s ringing – I<b>’ll answer</b> it.</i></li>
        <li><b>Đoán, không chắc</b> (hay đi với <i>probably, maybe, I think, I expect, I hope</i>): <i>I think it<b>’ll rain</b> later.</i></li>
        <li>⚠ <i>probably</i> đứng SAU <i>will</i> nhưng TRƯỚC <i>won’t</i>: <i>She<b>’ll probably</b> call.</i> · <i>She <b>probably won’t</b> call.</i></li>
        <li>Điều chắc chắn sẽ tới, mình không quyết được: <i>I<b>’ll be</b> 16 next month.</i></li>
      </ul>
      <h4>4. Tương lai tiếp diễn</h4>
      <p class="fml">will be + V-ing</p>
      <ul>
        <li>Việc <b>đang diễn ra</b> tại một thời điểm trong tương lai: <i>This time tomorrow I<b>’ll be sitting</b> in the exam room.</i></li>
        <li>So sánh: <i>I<b>’m watching</b> the match at 8.</i> (hẹn bắt đầu lúc 8) ≠ <i>I<b>’ll be watching</b> the match at 8.</i> (lúc 8 giờ thì đang xem rồi)</li>
      </ul>`,
    ex: [
      /* Ôn lại: câu MỚI cho điểm đã học (tuần 2: thì quá khứ · tuần 3: hiện tại hoàn thành · tuần 4: quá khứ hoàn thành) */
      { id: 'R', type: 'list',
        title: 'Warm-up: do you remember?',
        how: '👉 Eight quick questions from Weeks 2, 3 and 4.',
        items: [
          { t: 'I [[lost]] (lose) my phone on the bus yesterday.', h: '“yesterday” → quá khứ đơn.' },
          { t: '((*Have you ever eaten/Did you ever eaten/Have you ever ate)) snails?', h: 'Hỏi về trải nghiệm: Have + S + ever + V3.' },
          { t: 'We [[haven’t had|have not had]] (not have) a maths test so far this month.', h: '“so far” → hiện tại hoàn thành. Phủ định.' },
          { t: 'While I [[was cooking]] (cook) dinner, the lights went out.', h: 'Việc đang diễn ra thì có việc khác xen vào.' },
          { t: 'When we got to the station, our train ((*had already left/has already left/already leaves)).', h: 'Tàu chạy TRƯỚC khi mình tới, cả hai đều ở quá khứ.' },
          { t: 'By the time I was ten, I [[had begun|’d begun]] (begin) to learn English.', h: 'Việc xảy ra trước một mốc ở quá khứ: had + V3 của “begin”.' },
          { t: 'Nam was hungry because he [[hadn’t eaten|had not eaten]] (not eat) anything all day.', h: 'Chưa ăn TRƯỚC khi thấy đói. Phủ định.' },
          { t: 'My aunt ((*has worked/worked/is working)) at this hospital since 2015.', h: '“since 2015” → từ đó tới bây giờ.' },
        ] },

      /* Bỏ bài nghe nối tranh l2 (track u5-listening) cho bài ≤ 30 phút, 2/1/2027; bản đủ: git 8075f06 */
      /* Bài 2 (Context listening 3): dictation TỪNG CÂU, mỗi câu 1 file audio (u5-d1…8 cắt từ u5-listening) */
      { id: 'l3', type: 'list',
        title: 'Dictation: listen and type the missing words.',
        how: '👉 Tom is a journalist. He is going to a conference in Amsterdam. Tap ▶ and listen. Use short forms: <b>’m</b> = am, <b>’ll</b> = will.',
        items: [
          { snd: 'u5-d1', t: 'Tom: “… and my plane leaves Edinburgh on Tuesday at 11.05. It [[arrives]] at Amsterdam airport at 13.40.”', h: 'Giờ máy bay đến – theo lịch bay. 1 từ.' },
          { snd: 'u5-d4', t: 'Tom: “Oh, sorry. I [[’ll be working|will be working]] then. I [[’m flying|am flying]] to a conference in Amsterdam tomorrow morning.”', h: ['Lúc đó (7 giờ tối mai) đang làm việc. 3 từ.', 'Đã đặt vé máy bay. 2 từ.'] },
          { snd: 'u5-d6', t: 'Tom: “I haven’t decided yet. I’m interviewing someone at 6.30 so I probably [[won’t be|will not be]] back in time. I think I [[’ll get|will get]] a meal in town.”', h: ['Đoán, không chắc (probably). Phủ định. 2 từ.', '“I think” → chưa chắc. 2 từ.'] },
          { snd: 'u5-d7', t: 'Tom: “Oh, in the dining room, I think… no, actually, I [[’ll have|will have]] breakfast in my room, please.”', h: 'Đổi ý ngay lúc nói. 2 từ.' },
          { snd: 'u5-d8', t: 'Tom: “In a hundred years’ time the world [[will be]] a very different place. There’ll be millions more people but there [[won’t be|will not be]] much oil available for energy. And people [[will live]] much longer.”', h: ['Dự đoán chung về tương lai. 2 từ.', 'Dự đoán, phủ định. 2 từ.', 'Dự đoán. 2 từ.'] },
        ] },

      /* Bài 3 (Grammar ex 1): email – chọn hiện tại đơn (lịch trình) hay hiện tại tiếp diễn (kế hoạch) */
      { id: 'g1', type: 'text',
        title: 'Choose the correct verb forms.',
        how: '👉 Timetable → <b>present simple</b> · Arranged plan → <b>present continuous</b>.',
        paras: [
          { t: 'Hi Mark,' },
          { t: 'Why don’t you come with us to Yorkshire? It’s all arranged. Jo <span class="exv">is coming</span> to my house at six so we can go to the station together. The train ((*doesn’t leave/isn’t leaving)) until 6.45 but we don’t want to be late. It ((*stops/is stopping)) a lot on the way so it ((*doesn’t arrive/isn’t arriving)) until three in the afternoon.',
            h: ['Giờ tàu chạy – theo lịch.', 'Tàu dừng nhiều ga – theo lịch.', 'Giờ tàu đến – theo lịch.'] },
          { t: 'We ((stay/*are staying)) in a {{youth hostel}} and we ((spend/*are spending)) five days there. We can catch a bus some of the way from the station but it ((*doesn’t go/isn’t going)) all the way so we have to walk the last two miles from the village.',
            h: ['Đã đặt chỗ – kế hoạch của nhóm.', 'Kế hoạch đã sắp xếp.', 'Tuyến xe buýt cố định – theo lịch.'] },
          { t: 'We ((have/*are having)) breakfast and our evening meal at the youth hostel. It’s in a beautiful spot with lots to see. On the way back we need to set off early as there’s only one bus and it ((*leaves/is leaving)) at 8.30. The train back is faster so it ((*arrives/is arriving)) just after lunch.',
            h: ['Đã đặt bữa ăn – kế hoạch.', 'Giờ xe buýt – theo lịch.', 'Giờ tàu đến – theo lịch.'] },
          { t: 'Let us know if you can come.<br>Leo' },
        ] },

      /* Bài 4 (Grammar ex 2): hội thoại – hiện tại tiếp diễn hay will */
      { id: 'g2', type: 'list',
        title: 'Complete the dialogues. Use the <b>present continuous</b> or <b>will</b>.',
        how: '👉 Arranged plan → <b>’m / ’re / ’s + -ing</b> · Decided now / not sure → <b>will</b>.',
        examples: [ '<b>Tim:</b> To the cinema. Wait for me. I think I [[’ll come]] (come) with you.' ],
        items: [
          { t: '<b>Rachel:</b> I [[’m giving|am giving]] (give) Sophie a CD for her birthday. What [[are you giving]] (you / give) her?<br><b>Fiona:</b> I [[’ll probably get|will probably get]] (probably get) her a new {{purse}}. She keeps losing money from her old one.',
            h: ['Đã mua quà rồi – kế hoạch.', 'Hỏi về kế hoạch của Fiona.', 'Chưa chắc (probably). Nhớ vị trí của “probably”.'] },
          { t: '<b>John:</b> I need to finish packing today because we [[’re moving|are moving]] (move) tomorrow and there’s still lots to do.<br><b>Peter:</b> Don’t worry. I [[’ll come|will come]] (come) round tonight and help you.',
            h: ['Chuyển nhà ngày mai – đã sắp xếp.', 'Peter quyết định ngay lúc nói.'] },
          { t: '<b>Assistant:</b> We have milk chocolate, plain chocolate, with nuts, with fruit.<br><b>Man:</b> Er … what a lot of choice! I [[’ll have|will have]] (have) a bar of milk chocolate, please.', h: 'Quyết định ngay lúc nói.' },
          { t: '<b>Sarah:</b> [[Are you doing]] (you / do) anything special next Saturday?<br><b>Lee:</b> Yes, I am. My cousin [[is arriving|’s arriving]] (arrive) from Italy so I [[’m driving|am driving]] (drive) to the airport in the afternoon to meet him.',
            h: ['Hỏi về kế hoạch. Lee trả lời “Yes, I am.”', 'Lịch đến đã biết.', 'Kế hoạch đã sắp xếp.'] },
          { t: '<b>Carol:</b> Have you finished that book I lent you?<br><b>Sam:</b> Oh, sorry. I forgot all about it. I [[’ll get|will get]] (get) it now.', h: 'Quyết định ngay lúc nói.' },
        ] },

      /* Bài 5 (Grammar ex 4): nhìn tranh (ảnh sách, cắt từng ô img/ai/u5-pic-1…8). Thêm động từ gợi ý trong ngoặc cho rõ. Bỏ ex 3 */
      { id: 'g4', type: 'list', pics: [1, 3, 4, 5, 6, 7].map(i => 'u5-pic-' + i), picWide: true,
        title: 'Look at the pictures. Use the <b>present continuous</b>, <b>will</b> or <b>will be + -ing</b>.',
        how: '👉 Look at each picture first.',
        examples: [ 'I expect my parents [[will give]] (give) me books again for my birthday.' ],
        items: [
          { t: 'My grandfather [[will be|’ll be]] (be) eighty on his next birthday.', h: 'Chắc chắn sẽ tới, không ai quyết được.' },
          { t: 'I think I [[’ll be|will be|’ll become|will become]] (be) a teacher when I grow up.', h: '“I think” → chưa chắc.' },
          { t: 'At midday tomorrow I [[’ll be flying|will be flying]] (fly) over the Atlantic.', h: 'Lúc 12 giờ trưa mai đang ở trên máy bay → đang diễn ra.' },
          { t: 'This time next week we [[’ll be skiing|will be skiing]] (ski) in Austria.', h: '“This time next week” → đang diễn ra lúc đó.' },
          { t: 'We [[’re going|are going|’re travelling|are travelling|’re traveling|are traveling|’re sailing|are sailing]] (go) to Ireland by {{ferry}} this summer.', h: 'Đã đặt vé – kế hoạch.' },
        ] },

      /* Bài 6 – Exam practice: Listening Part 2 (G&VFirst_08 cắt bỏ phần giới thiệu, giữ 1 lần nghe; em tự nghe lại tuỳ ý). Bỏ Grammar focus task */
      { id: 'lis2', type: 'list', track: 'u5-exam', part: 'Exam practice',
        title: 'Listening Part 2: a tutor talks about a geography field trip to New Zealand. Complete the sentences.',
        how: '👉 Tap ▶ and listen. Write a word or short phrase in each gap.',
        tip: 'Nghe từ <b>đồng nghĩa</b> với các từ quanh chỗ trống: câu hỏi có <i>most students</i> → bài nghe có thể nói <i>our students usually…</i>',
        items: [
          { t: 'New Zealand was chosen because of the range of [[landscapes]] which can be seen.', h: 'Không chỉ có núi mà còn núi lửa, biển… Danh từ số nhiều.' },
          { t: 'The first week {{concentrate|concentrates}} on changes in [[agriculture]] over the last thirty years.', h: 'Ngành vẫn là nơi tạo nhiều việc làm nhất: nuôi cừu → bò, hươu.' },
          { t: 'The second week is spent studying the [[beaches]] on the west coast.', h: '“our main focus will be…”.' },
          { t: 'There is a limited chance of seeing a particular kind of [[penguin|penguins]] on the boat trip.', h: '“You might be lucky and catch sight of…”.' },
          { t: 'People are often not prepared for the [[insects]] on the west coast.', h: '“What they don’t expect is…” – cần thuốc xua.' },
          { t: 'Students should try to take a photograph of the [[sunset|sunsets]] if possible.', h: '“I hope you’ll get some good shots of…”.' },
          { t: 'Students need to write a [[questionnaire]] before they leave for New Zealand.', h: '“make sure you prepare that this week” – bảng câu hỏi.' },
          { t: 'Most students choose to go [[walking]] on their free weekend.', h: 'Rẻ hơn và ngắm cảnh được nhiều hơn.' },
          { t: 'Everyone needs to bring at least one [[notebook|note book]] with them.', h: '“a minimum of one…” – loại có bìa cứng.' },
          { t: '{{accommodation|Accommodation}} will be in [[tents]] for most of the trip.', h: '“the majority of which will be spent in…” – 4 người mỗi cái.' },
        ] },
    ],
  }, {
  /* ===================== TUẦN 5 · bài 2 – Vocabulary Unit 29 Looking back ===================== */
    kind: 'Vocabulary', icon: '🏛️', code: 'Unit 29', title: 'Looking back',
    quest: true,
    // chép vở: từ chính + từ là đáp án (hiện sau khi nộp)
    // Cô 2/1/2027 (Duyệt hoi05 a): ≤ 20 từ mới (24 → 20) + 8 câu ôn Unit 25–28 ở đầu + học từng từ một. Bỏ: reside, for some time, have no time for (bản đủ: git 8075f06)
    learn: 'cards',
    newWords: ['historian', 'archaeology', 'prehistoric', 'civilisation', 'invade', 'survive', 'evidence', 'monument'],
    newWordsAfter: ['records', 'population', 'inhabitants', 'tribes', 'ancestors', 'beliefs',
      'invasion', 'historic', 'historical', 'from time to time', 'kill time', 'take your time'],
    wordEx: {
      'historian': 'The historian wrote a book about old Huế.',
      'archaeology': 'She studies archaeology because she loves finding very old things.',
      'prehistoric': 'You can see prehistoric animals, like mammoths, in this museum.',
      'civilisation': 'We learned about the civilisation of ancient Egypt.',
      'invade': 'The army invaded the country in the spring.',
      'survive': 'Plants can’t survive without water.',
      'evidence': 'The police found evidence in the thief’s car.',
      'monument': 'This monument helps us remember the soldiers.',
    },
    ex: [
      /* Ôn lại: câu MỚI cho từ của Unit 25–28 */
      { id: 'R', type: 'list',
        title: 'Warm-up: do you remember?',
        how: '👉 Eight quick questions about words from Weeks 1 to 4.',
        items: [
          { t: 'The path up the hill is very ((*steep/shallow/frozen)), so walk slowly.', h: 'Đường dốc đứng.' },
          { t: 'The water here is ((*shallow/steep/misty)), so small children can play in it safely.', h: 'Nước nông, không sâu.' },
          { t: 'You eat too many sweets. You should cut [[down]] on sugar.', h: 'cut … on sth = ăn / dùng ít lại.' },
          { t: 'My dad has put [[on]] weight since he stopped playing football.', h: 'put … weight = tăng cân.' },
          { t: 'This song is so ((*catchy/sore/shallow)) that I can’t get it out of my head.', h: 'Dễ nhớ, nghe là thuộc.' },
          { t: 'My uncle ((*snores/sneezes/barks)) so loudly at night that nobody can sleep.', h: 'Ngáy.' },
          { t: 'I felt ((*guilty/proud/relieved)) because I had lied to my best friend.', h: 'Cảm thấy có lỗi.' },
          { t: 'We were ((*relieved/jealous/ashamed)) when the doctor said that Grandma was fine.', h: 'Nhẹ nhõm, hết lo.' },
        ] },

      /* Bài 1 (1.1 + 1.2): nghe thầy giáo nói về 2 bức ảnh (ảnh sách img/u29-photos.jpg) */
      { id: 'v12', type: 'list', track: 'u29-teacher', img: 'u29-photos.jpg',
        title: 'Listen to a teacher talking about the photos. Complete the information.',
        how: '👉 Tap ▶ and listen. Then answer all 5 questions.',
        examples: [ 'A – Location: [[France]]' ],
        items: [
          { t: 'A – Age: about [[17,000|17000|seventeen thousand]] years', h: 'Nghe “at least … years ago”. Viết số.' },
          { t: 'A – Why did people paint these animals? ((They wanted to decorate their homes./*Animals were the means of their survival./They wanted to teach children to draw.))', h: 'Người xưa sống nhờ săn bắt thú.' },
          { t: 'B – Location: [[China]]', h: 'The Great Wall of …' },
          { t: 'B – Age: about [[2,000|2000|two thousand]] years', h: '“which was built about … years ago”. Viết số.' },
          { t: 'B – Why was it built? ((to show the emperor’s power/*to protect the border and stop invasion/as a road for traders))', h: '“originally built to protect…”.' },
        ] },

      /* Bài 2 (2.1): bài đọc Brittany – chọn từ đúng */
      { id: 'v21', type: 'text',
        title: 'The early history of Brittany (France): choose the correct words.',
        how: '👉 Read the whole text first.',
        tip: '<b>history</b> = mọi việc đã xảy ra trong quá khứ · <b>story</b> = câu chuyện (kể để giải trí), hoặc một bản tin.',
        paras: [
          { t: 'We have {{archaeological}} <span class="exv">evidence</span> that people were living in Brittany, in north-western France, about 12,000 years ago. This period is known as {{prehistory}}, and there are no written ((catalogues/*records)) which go back this far, although the stone circles and {{monument|monuments}} that the people built are still standing today in places like Carnac. The ((*population/community)) must have been very small in these {{prehistoric}} times. Historians have no {{precise}} ((scores/*figures)), but there were certainly far fewer ((residents/*inhabitants)) than there are today. They belonged to different Celtic ((*tribes/teams)) and they are the ((*ancestors/relatives)) of modern French people. They survived by ((*hunting/chasing)) animals and {{gathering}} berries and fruit in the wild.',
            h: ['Tài liệu ghi chép bằng chữ.', 'Toàn bộ số người sống ở vùng đó.', 'Con số (thống kê).', 'Người sống ở một nơi (thời xưa, không phải “người thuê nhà”).', 'Nhóm người cùng gốc thời xưa.', 'Tổ tiên (rất xa xưa), không phải họ hàng.', 'Bắt thú để ăn.'] },
          { t: 'About 4,000 years ago, people in Brittany began to ((keep/*settle)) down rather than constantly moving around, and farming techniques improved. People began to grow {{crops}} and keep animals to provide meat, wool and milk. They also made ((*tools/gadgets)) out of iron, and this period is known as the Iron Age. The people of this time had quite {{sophisticated}} ((*beliefs/opinions)) and a strong tradition of telling ((histories/*stories)) {{orally}}, but they left no {{trace}} of a written language behind.',
            h: ['… down = định cư một chỗ.', 'Dụng cụ làm bằng sắt (gadgets = đồ điện tử nhỏ).', 'Niềm tin, tín ngưỡng.', 'Kể chuyện truyền miệng.'] },
        ] },

      /* Bài 3 (2.2, phần danh từ): họ từ – người + tính từ */
      { id: 'v22a', type: 'table',
        title: 'Word building: complete the table.',
        how: '👉 Type the missing words. <b>-</b> = no word.',
        cols: ['Noun', 'Person', 'Adjective'],
        examples: [ ['history', 'historian', 'historical / historic'] ],
        items: [
          { cells: ['prehistory', '-', '[[prehistoric]]'], h: 'Giống “historic”, thêm tiền tố.' },
          { cells: ['archaeology', '[[archaeologist]]', '[[archaeological]]'], h: ['Đuôi -ist.', 'Đuôi -ical.'] },
          { cells: ['evidence', '-', '[[evident]]'], h: 'Đổi đuôi -ence → -ent.' },
          { cells: ['politics', '[[politician]]', '[[political]]'], h: ['Đuôi -ian (chính trị gia).', 'Đuôi -al.'] },
          { cells: ['presidency', '[[president]]', '[[presidential]]'], h: ['Bỏ -cy, thêm -t.', 'Đuôi -tial.'] },
        ] },

      /* Bài 4 (2.2, phần động từ): danh từ + người. 19/12: bỏ ô “civilian” (đáp án sách có nhưng không phải “người đi khai hoá”) */
      { id: 'v22b', type: 'table',
        title: 'Word building: from verb to noun and person.',
        how: '👉 Type the missing words. <b>-</b> = no word.',
        cols: ['Verb', 'Noun', 'Person'],
        examples: [ ['populate', '[[population]]', '-'] ],
        items: [
          { cells: ['civilise', '[[civilisation|civilization]]', '-'], h: 'Đuôi -isation (nền văn minh).' },
          { cells: ['invade', '[[invasion]]', '[[invader]]'], h: ['Đổi -de → -sion.', 'Đuôi -er.'] },
          { cells: ['believe', '[[belief]]', '[[believer]]'], h: ['Đổi -ve → -f.', 'Đuôi -er.'] },
          { cells: ['survive', '[[survival]]', '[[survivor]]'], h: ['Đuôi -al.', 'Đuôi -or.'] },
        ] },

      /* Bài 5 (Error warning historic / historical) – thêm 4 câu luyện */
      { id: 'v22c', type: 'list',
        title: 'Choose <b>historic</b> or <b>historical</b>.',
        how: '👉 <b>historic</b> = very important (a historic day) · <b>historical</b> = about the past (a historical novel).',
        items: [
          { t: 'Today is a ((*historic/historical)) day for our school – we won the national cup for the first time!', h: 'Một ngày rất quan trọng, sẽ được nhớ mãi.' },
          { t: 'My sister loves reading ((historic/*historical)) novels about kings and queens.', h: 'Tiểu thuyết lấy bối cảnh quá khứ.' },
          { t: 'The museum keeps ((historic/*historical)) documents from the 18th century.', h: 'Tài liệu liên quan tới quá khứ.' },
          { t: 'Hội An is famous for its ((*historic/historical)) old town – thousands of tourists visit it every day.', h: 'Khu phố cổ quan trọng, có giá trị.' },
        ] },

      /* Bài 6 (3.1): last / pass / spend / take */
      { id: 'v31', type: 'list', side: true,
        title: 'Complete the sentences with the correct form of <b>last</b>, <b>pass</b>, <b>spend</b> or <b>take</b>.',
        how: '👉 Some verbs are used more than once.',
        tip: '<b>last</b> = kéo dài bao lâu · <b>spend</b> time doing sth = dành thời gian làm gì · <b>pass</b> = thời gian trôi qua · <b>take</b> = cần bao nhiêu thời gian để làm gì.',
        box: ['last', 'pass', 'spend', 'take'],
        examples: [ 'Several years have [[passed]] since I saw my friend Jenna.' ],
        items: [
          { t: 'Driving lessons usually [[last]] for about an hour.', h: 'Buổi học kéo dài bao lâu. Chủ ngữ số nhiều.' },
          { t: 'I [[spent]] last weekend camping with friends.', h: 'Dành thời gian làm gì. Quá khứ, bất quy tắc.' },
          { t: 'If I travel during the rush hour, it [[takes]] me an hour to get to the city centre.', h: 'it … me + thời gian + to V. Chủ ngữ “it”.' },
          { t: 'Food [[lasts]] longer if you keep it in the fridge.', h: 'Đồ ăn để được lâu. Chủ ngữ số ít.' },
          { t: 'I [[spent]] three hours writing the report for today’s meeting.', h: 'Dành thời gian làm gì. Quá khứ.' },
        ] },

      /* Bài 7 (4.1): cụm từ với “time” */
      { id: 'v41', type: 'list', stack: true,
        title: 'What does the <b>bold</b> expression mean?',
        how: '👉 Read the whole sentence, then choose.',
        examples: [ 'The party started at eight, and we arrived <b>on time</b>. ((*not early or late/very soon/for quite a long period/sometimes but not often))' ],
        items: [
          { t: 'I’m just getting off the bus so I’ll be there <b>in no time</b>. ((not early or late/*very soon/for quite a long period/sometimes but not often))', h: 'Sắp xuống xe buýt rồi…' },
          { t: 'Ellie doesn’t live near me now but I still see her <b>from time to time</b>. ((not early or late/very soon/for quite a long period/*sometimes but not often))', h: 'Không ở gần nhau nữa nhưng vẫn gặp…' },
          { t: 'I try to <b>make time for</b> sport at least three times a week. ((to do something while waiting/to do something without hurrying/to have no respect for someone/*to leave enough time to do something))', h: 'Sắp xếp để có thời gian chơi thể thao.' },
          { t: 'I <b>killed time</b> playing on the computer until you got here. ((*to do something while waiting/to do something without hurrying/to have no respect for someone/to leave enough time to do something))', h: '“until you got here” → trong lúc chờ.' },
          { t: '<b>Take your time</b> deciding which course you want to study. ((to do something while waiting/*to do something without hurrying/to have no respect for someone/to leave enough time to do something))', h: 'Đừng vội quyết định.' },
        ] },

      /* Bài 8 – Exam practice: Reading and Use of English Part 1 */
      { id: 'rue1', type: 'text', part: 'Exam practice',
        title: 'Reading Part 1: The first people of Britain. Choose A, B, C or D.',
        how: '👉 Read the whole text. There is an example at the beginning (0).',
        tip: 'Đọc từ đứng TRƯỚC và SAU chỗ trống, chọn từ rồi đọc lại cả câu.',
        paras: [
          { t: 'The time from the arrival of the first modern humans to the beginning of recorded history was a <span class="exv">period</span> of about 100 centuries, or 400 {{generations}}. We know little about what ((*went on/passed out/went through/passed by)) then because these {{ancient}} people left no written records. What we know about them comes from the ((claim/proof/*evidence/sign)) that archaeologists have found at different ((*sites/positions/settings/grounds)).',
            h: ['Điều gì đã … (xảy ra) – cụm động từ.', 'Đồ vật nhà khảo cổ tìm thấy = bằng chứng (không đếm được).', 'Nơi khai quật khảo cổ.'] },
          { t: 'Throughout prehistoric times there were many different ((families/descendants/*tribes/classes)) living in the British islands. These groups were often in ((contest/fight/battle/*conflict)) with their neighbours and frequently attacked each other. However, they also had contact with people in other parts of Europe and ((*traded/dealt/exchanged/bargained)) with them regularly.',
            h: ['Các nhóm người thời tiền sử (giống bài 2).', 'be in … with sb = xung đột, bất hoà với ai.', '… with sb = buôn bán với ai (không cần tân ngữ).'] },
          { t: 'The first written {{accounts}} of Britain ((belong/exist/begin/*date)) from the time when Julius Caesar and his army invaded over 2,000 years ago. Interestingly, the Romans did not increase the number of people in Britain by any great extent. To a population of three million, Caesar’s army and {{administration}} ((grew/*added/developed/raised)) only about 150,000.',
            h: ['… from = có từ (thời điểm nào).', '… (số lượng) to sth = thêm vào.'] },
        ] },
    ],
  }],
};

/* =====================================================================
   BOSS FIGHT – mini mock test B2 First (Use of English Part 1–4), mở sau mỗi 4 tuần.
   Câu hỏi soạn mới, chỉ dùng ngữ pháp + từ vựng các Unit đã học. Cùng cú pháp với bài học:
   ((a/*b)) chọn · [[x|y]] gõ chữ. p = Part (1–4). ult: true = câu ULTIMATE (khó, gây/nhận sát thương x2).
   Part 3: base = từ gốc (IN HOA). Part 4: first = câu gốc, key = từ cho sẵn.
   after = mở khi OPEN_WEEK >= after (cô xem trước: ?boss=boss1&preview).
   ===================================================================== */
const BOSSES = [
  { id: 'boss1', after: 4, name: 'Tense Titan', img: 'boss-1', fx: 'b1', arena: 'arena-1', units: 'Unit 1 · Unit 2 · Unit 25',
    qs: [
      { p: 1, t: 'From the top of the hill we had a breathtaking ((*view/sight/look/scene)) of the whole valley.', h: 'have a … of something = nhìn thấy toàn cảnh.' },
      { p: 1, t: 'The path to the waterfall was very ((*steep/high/tall/sharp)), so we walked slowly.', h: 'Đường dốc đứng, khó đi lên.' },
      { p: 1, t: 'We stopped next to a small ((*stream/wave/tide/current)) to fill our water bottles.', h: 'Dòng nước nhỏ chảy trên núi.' },
      { p: 1, t: 'In the evening a thick ((*fog/smoke/steam/dust)) came down and we could hardly see the road.', h: 'Hiện tượng thời tiết làm khó nhìn thấy đường.' },
      { p: 2, t: 'Hi Sam! I [[am]] writing to you from a campsite in the mountains.', h: 'Việc đang làm ngay lúc viết thư.', d: ['is', 'are', 'was'] },
      { p: 2, t: 'We [[are]] staying here until Sunday, and then we drive home.', h: 'Kế hoạch / việc tạm thời: hiện tại tiếp diễn.', d: ['is', 'were', 'do'] },
      { p: 2, t: 'Every morning we get up early, but today it is raining, so we [[are|\'re]] playing cards in the tent.', h: 'Việc đang diễn ra lúc này.', d: ['is', 'were', 'do'] },
      { p: 2, t: 'What [[do]] you usually do at the weekend?', h: 'Câu hỏi về thói quen: hiện tại đơn.', d: ['are', 'is', 'does'] },
      { p: 2, t: 'When I was younger, I [[used]] to spend every summer on my uncle’s farm.', h: 'Thói quen trong quá khứ, bây giờ không còn: … to + V.', d: ['would', 'use', 'was'] },
      { p: 2, t: 'We [[were]] watching a film when the power suddenly went off.', h: 'Việc đang diễn ra thì bị xen vào. Chủ ngữ “we”.', d: ['was', 'are', 'had'] },
      { p: 2, t: 'It took me months to get used to [[living|being]] in such a big city.', h: 'get used to + V-ing.', d: ['live', 'lived', 'lives'] },
      { p: 2, t: '[[Did]] you use to play any sport at primary school?', h: 'Câu hỏi với used to: trợ động từ ở quá khứ.', d: ['Do', 'Were', 'Have'] },
      { p: 3, base: 'ROCK', t: 'We climbed up a narrow [[rocky]] path to reach the top.', h: 'Cần tính từ đứng trước danh từ “path”.', d: ['rocked', 'rocking', 'rockless'] },
      { p: 3, base: 'FOG', t: 'It was such a [[foggy]] morning that we couldn’t see the lake.', h: 'Tính từ chỉ thời tiết, đuôi giống “misty”.', d: ['fogs', 'fogging', 'fogged'] },
      { p: 3, base: 'BREATH', t: 'The view from the summit was absolutely [[breathtaking]].', h: 'Tính từ ghép: đẹp đến “nín thở”.', ult: true, d: ['breathless', 'breathing', 'breathed'] },
      { p: 3, base: 'DANGER', t: 'Swimming in the river can be [[dangerous]] after heavy rain.', h: 'Cần tính từ sau “be”.', d: ['endanger', 'dangerously', 'dangers'] },
      { p: 4, first: 'There is a strange taste in this milk.', key: 'TASTES', t: 'This milk [[tastes strange|tastes a bit strange|tastes very strange]].', h: '“taste” là động từ trạng thái: dùng thì đơn.', ult: true, d: ['is tasting strange', 'tasted strange', 'taste strange'] },
      { p: 4, first: 'It annoys me that Tom arrives late so often.', key: 'ALWAYS', t: 'Tom [[is always arriving late|\'s always arriving late|is always coming late|\'s always coming late]], which annoys me.', h: '“always” + hiện tại tiếp diễn để phàn nàn.', ult: true, d: ['is always arrive late', 'is arriving always late', 'was always arriving late'] },
      { p: 4, first: 'This bike belongs to my brother.', key: 'OWNS', t: 'My brother [[owns this bike]].', h: 'Động từ trạng thái chỉ sở hữu.', ult: true, d: ['is owning this bike', 'own this bike', 'has owned this bike'] },
      { p: 4, first: 'What’s your opinion of the new teacher?', key: 'THINK', t: 'What [[do you think of|do you think about]] the new teacher?', h: '“think” = có ý kiến → thì đơn.', ult: true, d: ['are you thinking of', 'did you think of', 'do you thinking of'] },
      { p: 4, first: 'I played the piano as a child, but I don’t play it any more.', key: 'USED', t: 'I [[used to play the piano|used to play piano]] as a child.', h: 'Thói quen trong quá khứ, bây giờ không còn: used to + V.', ult: true, d: ['am used to playing the piano', 'use to play the piano', 'used to playing the piano'] },
      { p: 4, first: 'Living in the countryside still feels strange to me.', key: 'USED', t: 'I [[am not used to living|’m not used to living|am still not used to living|’m still not used to living]] in the countryside.', h: 'be used to + V-ing = đã quen. Câu phủ định ở hiện tại.', ult: true, d: ['did not use to live', 'am not used to live', 'used not to living'] },
      { p: 4, first: 'The phone rang in the middle of my shower.', key: 'HAVING', t: 'The phone rang while I [[was having a shower|was having my shower]].', h: 'Việc đang diễn ra thì bị xen vào: quá khứ tiếp diễn.', ult: true, d: ['am having a shower', 'had having a shower', 'were having a shower'] },
      { p: 4, first: 'Every evening my grandfather told us a story.', key: 'WOULD', t: 'My grandfather [[would tell us a story|would tell us stories]] every evening.', h: 'would + V = thói quen (hành động) trong quá khứ.', ult: true, d: ['would telling us a story', 'would told us a story', 'would to tell us a story'] },
    ] },
];

/* =====================================================================
   SIDE QUEST – video cô tự làm (Google Drive, chia sẻ "Bất kỳ ai có đường liên kết").
   Mỗi quest là 1 bài như bài tuần (cùng cú pháp), thêm: id, week (mở khi OPEN_WEEK >= week),
   video = ID file Drive (phần giữa /d/…/view), mins = độ dài video.
   newWords = từ cần chép vở. Link riêng: ?sq=<id> (cô xem trước: &preview).
   ===================================================================== */
const SIDEQUESTS = [];

// Tuần đang mở = số lớn nhất giữa OPEN_WEEK_SET và các mục OPEN_DATES đã tới ngày (giờ VN) + đã có bài
// Tài khoản tester (thedukeofgamers) luôn thấy MỌI tuần đã có bài, kể cả tuần chưa tới ngày mở. Học sinh khác không đổi.
const TESTERS_OPEN_ALL = ['thedukeofgamers'];
const IS_TESTER = (() => { try { return ['yumi-auth-b2', 'yumi-auth'].some(k => { const a = JSON.parse(localStorage.getItem(k) || 'null'); return !!(a && a.me && TESTERS_OPEN_ALL.includes(String(a.me.user || '').toLowerCase())); }); } catch (e) { return false; } })();
const OPEN_WEEK = IS_TESTER ? Math.max(OPEN_WEEK_SET, ...Object.keys(LESSONS).map(Number).filter(n => n > 0)) : Object.keys(OPEN_DATES).reduce((w, k) => (+k > w && LESSONS[k] && Date.parse(OPEN_DATES[k] + 'T00:00:00+07:00') <= Date.now() ? +k : w), OPEN_WEEK_SET);
