/* =========================================================================
   GÓC NGHỀ — Dữ liệu cốt truyện
   -------------------------------------------------------------------------
   Muốn thêm nghề / sửa tình huống: chỉ cần sửa file này.

   Cấu trúc một câu thoại (line):
     { w: 'n' | 'me' | <id nhân vật>, t: 'Nội dung',
       if: 'flag' hoặc ['flag1','flag2'] (hiện nếu có ÍT NHẤT 1 flag),
       not: 'flag' (ẩn nếu có flag), bg: 'classroom' (đổi cảnh),
       note: 'Ghi vào Sổ tay' }
   Biến trong câu thoại:
     {ten}  tên người chơi        {xung} anh/chị   {Xung} Anh/Chị
     {thay} thầy/cô               {Thay} Thầy/Cô
   Một lựa chọn (choice):
     { t: 'Nội dung lựa chọn', fx: { <mã chỉ số>: +/-điểm },
       set: ['flag'] (nhân vật sẽ "nhớ"), r: [câu thoại kết quả],
       tip: 'Góc nhìn nghề' }
   ========================================================================= */

window.GOCNGHE_CONFIG = {
  // Dán link Google Form khảo sát sau chơi thử vào đây (để trống = ẩn nút)
  feedbackUrl: '',
  admissionsUpdated: 'mùa tuyển sinh 2026',
  generalNotes: [
    'Theo Quy chế tuyển sinh 2026 (Thông tư 06/2026/TT-BGDĐT), tổ hợp xét tuyển phải có Toán hoặc Ngữ văn.',
    'Khi xét bằng điểm thi tốt nghiệp THPT, tổng 3 môn trong tổ hợp phải đạt tối thiểu 15/30 điểm; mỗi thí sinh đăng ký tối đa 15 nguyện vọng.',
    'Tổ hợp, chỉ tiêu và điểm chuẩn thay đổi theo từng năm và từng trường. Hãy đối chiếu đề án tuyển sinh chính thức trên website của trường trước khi đăng ký.'
  ],
  officialPortal: { name: 'Cổng thông tin tuyển sinh của Bộ GD&ĐT', url: 'https://thisinh.thithptquocgia.edu.vn' }
};

window.GOCNGHE_CAREERS = [
/* =======================================================================
   1. GIÁO VIÊN — dựa trên kịch bản "game play.docx"
   ======================================================================= */
{
  id: 'giaovien',
  name: 'Giáo viên',
  field: 'Giáo dục',
  place: 'Trường THCS A',
  blurb: 'Đứng lớp môn Địa lí, từ giáo viên thực tập đến tổ trưởng chuyên môn.',
  color: '#F2C14E',
  ink: '#3A2A00',
  mentor: 'mai',
  stats: [
    { id: 'ql', name: 'Quản lí lớp học',
      hi: 'Bạn giữ được nhịp lớp mà không cần đến biện pháp gây sợ hãi.',
      mid: 'Bạn kiểm soát lớp ở mức ổn, đôi lúc còn lúng túng khi lớp ồn.',
      lo: 'Quản lí lớp là điểm cần luyện thêm — đây cũng là thử thách lớn nhất của giáo viên mới.' },
    { id: 'tc', name: 'Thấu cảm',
      hi: 'Học sinh và phụ huynh cảm thấy được lắng nghe khi làm việc với bạn.',
      mid: 'Bạn quan tâm đến học sinh, nhưng chưa phải lúc nào cũng thể hiện được ra ngoài.',
      lo: 'Một vài quyết định khiến học sinh ngại gần bạn. Hãy thử đặt mình vào vị trí của các em.' },
    { id: 'cm', name: 'Chuyên môn',
      hi: 'Bạn dạy chắc kiến thức và biết biến câu hỏi của học sinh thành bài học.',
      mid: 'Kiến thức của bạn vững, phương pháp còn có thể linh hoạt hơn.',
      lo: 'Chuyên môn cần được chăm chút hơn: soạn bài kỹ, kiểm tra số liệu trước khi dạy.' },
    { id: 'tn', name: 'Tín nhiệm',
      hi: 'Đồng nghiệp và nhà trường tin tưởng giao việc cho bạn.',
      mid: 'Nhà trường đang quan sát thêm trước khi giao việc lớn.',
      lo: 'Bạn cần lấy lại niềm tin của đồng nghiệp qua những việc nhỏ.' }
  ],
  cast: {
    mai:   { name: 'Cô Mai',  look: { skin: '#E8B98F', hair: '#2B1B14', style: 'bun', shirt: '#B5443A', glasses: true } },
    minh:  { name: 'Minh',    look: { skin: '#E3A97A', hair: '#1A1310', style: 'spiky', shirt: '#FFFFFF', tie: '#C8302D', kid: true } },
    lan:   { name: 'Lan',     look: { skin: '#EFC3A0', hair: '#24160F', style: 'ponytail', shirt: '#FFFFFF', tie: '#C8302D', kid: true } },
    bo:    { name: 'Bố của Minh', look: { skin: '#D9A07A', hair: '#2A2421', style: 'short', shirt: '#5D6B7A' } },
    thao:  { name: 'Cô Thảo', look: { skin: '#F0C7A4', hair: '#3A2418', style: 'long', shirt: '#7BA05B' } }
  },
  mentorWords: {
    hi: 'Cô thấy em có tố chất của một người thầy: biết dừng lại, biết lắng nghe. Cứ giữ vậy nhé.',
    mid: 'Em đang tiến bộ. Nghề này không ai giỏi ngay từ đầu, quan trọng là em rút được gì sau mỗi tiết.',
    lo: 'Tiết dạy hôm nay chưa như ý, nhưng cô đã từng như thế. Mình cùng xem lại từng tình huống nhé.'
  },
  chapters: [
    { title: 'Ngày đầu đứng lớp', role: 'Giáo viên thực tập',
      pass: 'Kết thúc đợt thực tập, cô Mai viết nhận xét tốt. Nhà trường mời bạn về công tác chính thức từ năm học sau.',
      retry: 'Đợt thực tập khép lại với vài điều cần cải thiện. Cô Mai vẫn đề xuất nhà trường nhận bạn, kèm lời dặn: "Năm đầu, em dự giờ cô thêm nhé."',
      scenes: [
      { id: 't1', title: 'Tiết 4, lớp 8B', bg: 'staffroom',
        lines: [
          { w: 'n', t: 'Chào mừng đến với Góc Nghề! Bạn đã chọn thử sức nghề Giáo viên, và hôm nay bạn là giáo viên thực tập của Trường THCS A. Hãy cố gắng ghi điểm với học sinh và giáo viên phụ trách nhé!' },
          { w: 'n', show: 'mai', t: 'Đây là cô Mai, giáo viên hướng dẫn chuyên môn Địa lí của bạn. Nếu quên điều cô dặn, hãy mở Sổ tay để xem lại phần Ghi nhớ.' },
          { w: 'mai', t: 'Hôm nay là ngày đầu tiên thực tập của em, tự tin lên nhé. Nhớ là tiết 4 ngay sau giờ ra chơi đấy, ở lớp 8B. Cô sẽ ngồi cuối lớp dự giờ và đồng hành cùng em.',
            note: 'Tiết 4, ngay sau giờ ra chơi, lớp 8B. Cô Mai ngồi cuối lớp dự giờ.' },
          { w: 'n', bg: 'classroom', t: 'Tiết 4, lớp 8B. Bài hôm nay: Khí hậu Việt Nam. Bạn mới giảng được năm phút thì cuối lớp bắt đầu ồn ào — Minh đang kể chuyện bóng đá, cả dãy bàn cười rộ.' },
          { w: 'minh', t: '…rồi nó sút một phát, thủ môn đứng hình luôn! Ha ha!' }
        ],
        q: 'Học sinh đang mất trật tự và không nghe bạn giảng bài. Bạn sẽ?',
        choices: [
          { t: 'Gõ mạnh thước lên bàn, chỉ điểm một học sinh gây mất trật tự lên bảng làm bài.',
            fx: { ql: 5, tc: -10 }, set: ['minh_bang'],
            r: [
              { w: 'n', t: 'Cạch! Cả lớp im bặt. Minh lúng túng bước lên bảng, không trả lời được câu hỏi. Vài bạn bật cười.' },
              { w: 'minh', t: '…Em xin lỗi {thay}.' },
              { w: 'n', t: 'Lớp trật tự trở lại. Nhưng suốt phần còn lại của tiết, Minh cúi gằm mặt.' },
              { w: 'mai', t: 'Lớp im được là tốt. Nhưng em để ý xem, gọi lên bảng như một hình phạt thì em ấy sẽ sợ môn mình đấy.',
                note: 'Đừng dùng việc gọi lên bảng như một hình phạt.' }
            ],
            tip: 'Biện pháp mạnh dập được tiếng ồn ngay, nhưng gọi học sinh lên bảng để phạt dễ khiến em thấy bị bẽ mặt trước bạn bè. Nhiều giáo viên tách riêng việc nhắc nhở kỷ luật với việc kiểm tra kiến thức.' },
          { t: 'Không làm gì cả và tiếp tục giảng bài.',
            fx: { ql: -10, cm: -5, tn: -5 }, set: ['ignored'],
            r: [
              { w: 'n', t: 'Bạn cố nói to hơn. Tiếng ồn lan sang dãy giữa. Đến cuối tiết, gần nửa lớp chưa chép kịp ý chính.' },
              { w: 'mai', t: 'Em giảng kỹ, nhưng học sinh không nghe thì bài cũng khó vào. Lần sau đừng ngại dừng lại một chút.',
                note: 'Học sinh không nghe thì đừng ngại dừng lại.' }
            ],
            tip: 'Bỏ qua tiếng ồn giữ được tiến độ trong vài phút, nhưng cả lớp sẽ ngầm hiểu rằng mất trật tự không có hậu quả gì. Quản lí lớp là kỹ năng mà giáo viên mới thường thấy khó nhất.' },
          { t: 'Dừng giảng bài cho đến khi lớp để ý và trật tự lại, sau đó nhắc nhở ngắn gọn.',
            fx: { ql: 10, tc: 5, tn: 10 }, set: ['calm'],
            r: [
              { w: 'n', t: 'Bạn đặt phấn xuống, đứng yên nhìn về cuối lớp. Mười giây sau, tiếng cười nhỏ dần rồi tắt hẳn.' },
              { w: 'me', t: 'Cảm ơn các em. Mình tập trung thêm mười lăm phút nữa thôi, phần này sẽ có trong bài kiểm tra đấy.' },
              { w: 'minh', t: 'Dạ… em xin lỗi {thay} ạ.' },
              { w: 'mai', t: 'Cách em dừng lại rất bình tĩnh. Giọng nhẹ mà lớp vẫn nghe — đó là điều cô muốn thấy.',
                note: 'Bình tĩnh dừng lại, nhắc ngắn gọn — cô Mai đánh giá cao.' }
            ],
            tip: 'Khoảng lặng có chủ đích là kỹ thuật quen thuộc trong quản lí lớp: học sinh tự nhận ra sự thay đổi mà không ai bị nêu tên. Đổi lại, bạn cần đủ bình tĩnh để chịu vài giây im lặng khó xử.' },
          { t: 'Quát tháo học sinh.',
            fx: { tc: -15, tn: -10 }, set: ['shouted'],
            r: [
              { w: 'n', t: 'Cả lớp giật mình. Một bạn bàn đầu làm rơi bút. Lớp im lặng — nhưng là kiểu im lặng nặng nề.' },
              { w: 'mai', t: 'Cô hiểu em sốt ruột. Nhưng quát thì lớp sợ, chứ chưa chắc đã nghe. Lần sau mình thử cách khác nhé.',
                note: 'Quát thì lớp sợ, chưa chắc đã nghe.' }
            ],
            tip: 'Quát tháo cho kết quả tức thì nhưng làm mất cảm giác an toàn trong lớp, và học sinh thường học kém đi khi căng thẳng. Giữ bình tĩnh dưới áp lực là một phần quan trọng của nghề giáo.' }
        ] },

      { id: 't2', title: 'Câu hỏi ngoài giáo án', bg: 'classroom',
        lines: [
          { w: 'n', t: 'Gần cuối tiết, Lan — lớp phó học tập — giơ tay.' },
          { w: 'lan', t: 'Thưa {thay}, em đọc báo thấy nói Hà Nội ngày càng nóng hơn. So với hồi ông bà em còn nhỏ thì nóng hơn bao nhiêu độ ạ?' },
          { w: 'n', t: 'Câu hỏi nằm ngoài giáo án, và bạn không nhớ con số chính xác.' }
        ],
        q: 'Bạn trả lời Lan thế nào?',
        choices: [
          { t: 'Đưa ra một con số nghe có vẻ hợp lý cho xong.',
            fx: { cm: -10, tn: -5 }, set: ['made_up'],
            r: [
              { w: 'me', t: 'Khoảng… 3 độ em ạ.' },
              { w: 'n', t: 'Lan cẩn thận ghi vào vở. Cuối giờ, cô Mai khẽ hỏi bạn lấy số liệu ở đâu.' },
              { w: 'mai', t: 'Không chắc thì mình hẹn lại. Con số thầy cô nói, học sinh nhớ lâu lắm đấy.',
                note: 'Không chắc thì hẹn tra cứu, đừng đoán số liệu.' }
            ],
            tip: 'Học sinh tin lời thầy cô gần như tuyệt đối, nên một con số đoán bừa có thể theo các em rất lâu. Nói "thầy/cô cần kiểm tra lại" không làm giảm uy tín — nó dạy học sinh cách làm việc với thông tin.' },
          { t: 'Thừa nhận mình chưa chắc, hẹn tra cứu và trả lời Lan vào buổi sau.',
            fx: { cm: 5, tc: 5, tn: 5 }, set: ['promise_lan'],
            r: [
              { w: 'me', t: 'Câu hỏi hay lắm. {Thay} chưa nhớ chính xác, {thay} sẽ tìm số liệu từ nguồn đáng tin rồi trả lời em vào tiết sau nhé.' },
              { w: 'lan', t: 'Dạ, em cảm ơn {thay}! Em cũng sẽ thử tìm ạ.' },
              { w: 'n', t: 'Bạn ghi vội lời hứa vào sổ.', note: 'Đã hứa trả lời Lan về nhiệt độ Hà Nội vào tiết sau.' }
            ],
            tip: 'Thừa nhận giới hạn hiểu biết và giữ lời hứa là cách xây uy tín bền vững với học sinh. Tra cứu nguồn tin cậy cũng là việc giáo viên làm hằng ngày.' },
          { t: 'Nói câu này không có trong bài, để tập trung ôn thi.',
            fx: { cm: -5, tc: -10 }, set: ['brushed'],
            r: [
              { w: 'lan', t: '…Dạ.' },
              { w: 'n', t: 'Lan hạ tay xuống. Từ đó đến hết tiết, em không giơ tay thêm lần nào.' }
            ],
            tip: 'Bám sát chương trình là cần thiết, nhưng một câu trả lời cụt có thể làm học sinh ngại đặt câu hỏi. Nhiều giáo viên giữ một góc bảng cho "câu hỏi để dành" và quay lại sau.' },
          { t: 'Biến câu hỏi thành nhiệm vụ nhỏ: mỗi tổ tìm số liệu và báo cáo vào tiết sau.',
            fx: { cm: 10, ql: 5, tn: 5 }, set: ['project_lan'],
            r: [
              { w: 'me', t: 'Mình cùng tìm hiểu nhé! Mỗi tổ tìm một nguồn số liệu về nhiệt độ Hà Nội, tiết sau báo cáo trong hai phút.' },
              { w: 'n', t: 'Cả lớp xôn xao — lần này là kiểu xôn xao hào hứng.' },
              { w: 'mai', t: 'Ý tưởng tốt. Nhớ hướng dẫn các em nguồn nào đáng tin nhé.', note: 'Giao nhiệm vụ tìm số liệu thì phải chỉ nguồn đáng tin.' }
            ],
            tip: 'Biến câu hỏi của học sinh thành hoạt động học là cách dạy học tích cực mà chương trình giáo dục phổ thông 2018 khuyến khích. Đổi lại, giáo viên phải chuẩn bị thêm và giữ được thời gian.' }
        ] }
    ] },

    { title: 'Năm học đầu tiên', role: 'Giáo viên chính thức',
      pass: 'Cuối năm, bạn được xếp loại hoàn thành tốt nhiệm vụ. Hiệu trưởng ghi tên bạn vào danh sách giáo viên cốt cán của tổ.',
      retry: 'Năm học đầu khép lại với nhiều bài học. Tổ chuyên môn đề nghị bạn tham gia thêm một khoá bồi dưỡng trước năm học mới.',
      scenes: [
      { id: 't3', title: 'Tin nhắn lúc 22 giờ', bg: 'night',
        lines: [
          { w: 'n', t: 'Một năm sau, bạn chính thức về trường và được phân công chủ nhiệm lớp 9B — chính là lớp 8B năm ngoái. 22 giờ tối, điện thoại rung.' },
          { w: 'n', if: 'minh_bang', t: 'Tin nhắn từ bố của Minh — cậu học trò từng bị bạn gọi lên bảng năm ngoái.' },
          { w: 'bo', if: 'minh_bang', t: '{Thay} ơi, sao con tôi kiểm tra Địa có 4 điểm? Năm ngoái cháu về kể bị {thay} gọi lên bảng trước cả lớp, giờ cháu sợ môn này lắm. {Thay} xem nâng điểm cho cháu được không?' },
          { w: 'bo', if: 'calm', t: '{Thay} ơi, cháu nhà tôi bảo thích học {thay} lắm, mà sao kiểm tra Địa chỉ được 4 điểm? {Thay} xem nâng điểm cho cháu được không?' },
          { w: 'bo', not: ['minh_bang', 'calm'], t: '{Thay} ơi, sao con tôi kiểm tra Địa có 4 điểm? Cháu bảo học bài rồi mà. {Thay} xem nâng điểm cho cháu được không?' }
        ],
        q: 'Đã 22 giờ. Bạn phản hồi thế nào?',
        choices: [
          { t: 'Trả lời ngay, giải thích thật chi tiết về cách chấm điểm.',
            fx: { cm: 5, tn: -5 }, set: ['late_reply'],
            r: [
              { w: 'n', t: 'Cuộc nhắn tin kéo dài đến gần nửa đêm. Phụ huynh chưa thật sự đồng ý, còn bạn thì mất ngủ trước buổi dạy sáng mai.' }
            ],
            tip: 'Phản hồi nhanh thể hiện sự tận tâm, nhưng trao đổi qua tin nhắn đêm khuya dễ gây hiểu lầm và bào mòn sức khoẻ. Nhiều trường khuyến khích giáo viên thống nhất khung giờ liên lạc với phụ huynh ngay từ đầu năm.' },
          { t: 'Nhắn ngắn gọn để ghi nhận, hẹn gặp trực tiếp trong giờ hành chính, mang theo bài làm của Minh.',
            fx: { tc: 10, tn: 10, ql: 5 }, set: ['met_parent'],
            r: [
              { w: 'me', t: 'Em chào anh, em đã nhận được tin nhắn. Sáng thứ Bảy anh ghé trường được không ạ? Em và anh cùng xem bài làm của Minh và bàn cách giúp cháu tiến bộ.' },
              { w: 'n', bg: 'staffroom', t: 'Buổi gặp diễn ra nhẹ nhàng. Bố Minh xem bài làm: điểm thấp vì Minh bỏ trống phần vẽ biểu đồ.' },
              { w: 'bo', if: 'minh_bang', t: 'Hoá ra cháu sợ nên không dám hỏi. {Thay} để ý cháu giúp tôi nhé.' },
              { w: 'bo', not: 'minh_bang', t: 'Thế thì tôi hiểu rồi. Cảm ơn {thay} đã giải thích rõ ràng.' }
            ],
            tip: 'Dựa vào bằng chứng (bài làm, đáp án) và gặp trực tiếp giúp cuộc trò chuyện chuyển từ "xin điểm" sang "cùng giúp con". Phối hợp với gia đình là phần việc ít ai nghĩ tới khi chọn nghề giáo.' },
          { t: 'Đồng ý nâng điểm cho êm chuyện.',
            fx: { cm: -15, tn: -15 }, set: ['raised'],
            r: [
              { w: 'n', t: 'Tuần sau, cả lớp biết chuyện. Vài phụ huynh khác cũng nhắn tin xin điểm.' },
              { w: 'mai', t: 'Em ơi, điểm số phải công bằng với cả lớp. Lần sau có gì khó cứ hỏi cô.', note: 'Điểm số phải công bằng với cả lớp.' }
            ],
            tip: 'Nâng điểm vì áp lực làm mất tính công bằng — nguyên tắc cốt lõi của đánh giá học sinh — và thường kéo theo nhiều yêu cầu tương tự.' },
          { t: 'Để đó mai tính, không trả lời.',
            fx: { tc: -5, tn: -5 }, set: ['no_reply'],
            r: [
              { w: 'n', t: 'Sáng hôm sau, phụ huynh gọi thẳng cho ban giám hiệu vì "{thay} chủ nhiệm không trả lời".' }
            ],
            tip: 'Không trả lời tin nhắn ngoài giờ là chính đáng, nhưng một tin xác nhận ngắn giúp phụ huynh biết mình được lắng nghe — và tránh để sự việc lên cao hơn.' }
        ] },

      { id: 't4', title: 'Tiết thao giảng', bg: 'classroom',
        lines: [
          { w: 'n', t: 'Tổ chuyên môn giao bạn dạy một tiết thao giảng cấp trường. Ban giám hiệu và đồng nghiệp sẽ cùng dự giờ.' },
          { w: 'mai', t: 'Tiết này mọi người góp ý thẳng thắn lắm. Em định dạy thế nào?' },
          { w: 'lan', if: 'promise_lan', t: '{Thay} ơi, từ hôm {thay} hướng dẫn, em đã tìm hiểu thêm về nhiệt độ Hà Nội. Em xin trình bày trong tiết thao giảng được không ạ?' },
          { w: 'n', if: 'project_lan', t: 'Lớp 9B vẫn nhớ hoạt động "thám tử số liệu" năm ngoái và háo hức chờ tiết mới.' },
          { w: 'lan', if: ['made_up', 'brushed'], t: '(thì thầm với bạn) Tiết thao giảng chắc lại chỉ chép bài thôi…' }
        ],
        q: 'Bạn chuẩn bị tiết thao giảng thế nào?',
        choices: [
          { t: 'Dạy theo cách quen thuộc: giảng và ghi chép, ít rủi ro.',
            fx: { cm: 5, ql: 5 },
            r: [
              { w: 'n', t: 'Tiết dạy trôi chảy, đúng giờ. Phần góp ý ghi: "Chắc chắn nhưng chưa có điểm nhấn."' }
            ],
            tip: 'Một tiết học an toàn vẫn có giá trị. Tuy vậy, chương trình 2018 chú trọng phát triển năng lực, nên tiết thao giảng thường được kỳ vọng có hoạt động để học sinh tự làm.' },
          { t: 'Thử dự án nhỏ: học sinh tự vẽ biểu đồ khí hậu từ số liệu thật rồi trình bày.',
            fx: { cm: 10, ql: -5, tc: 5 }, set: ['bold_lesson'],
            r: [
              { w: 'n', t: 'Học sinh rất hào hứng, nhưng hết giờ mà hai nhóm vẫn chưa vẽ xong.' },
              { w: 'n', if: ['promise_lan', 'project_lan'], t: 'Phần trình bày của Lan là điểm sáng: em dẫn nguồn số liệu rõ ràng, cả hội đồng gật gù.' },
              { w: 'mai', t: 'Ý tưởng tốt, chỉ cần chia thời gian chặt hơn.' }
            ],
            tip: 'Đổi mới phương pháp đi kèm rủi ro về thời gian và trật tự. Giáo viên có kinh nghiệm thường thử ở quy mô nhỏ trước khi đưa vào tiết quan trọng.' },
          { t: 'Tải một giáo án mẫu trên mạng và dạy y nguyên.',
            fx: { cm: -10, tn: -10 },
            r: [
              { w: 'n', t: 'Một đồng nghiệp nhận ra giáo án giống hệt một bài đăng trên mạng, kể cả lỗi chính tả.' }
            ],
            tip: 'Tham khảo tài liệu là bình thường; vấn đề là dạy y nguyên mà không điều chỉnh cho học sinh của mình. Soạn bài là phần việc "vô hình" chiếm nhiều thời gian của giáo viên.' },
          { t: 'Nhờ cô Mai góp ý trước, giữ khung bài chắc và thêm một hoạt động nhóm ngắn.',
            fx: { cm: 10, tn: 10, ql: 5 }, set: ['asked_mai'],
            r: [
              { w: 'mai', t: 'Cô thích việc em hỏi trước. Bớt một slide, thêm năm phút cho các nhóm là vừa.', note: 'Bớt một slide, thêm thời gian cho hoạt động nhóm.' },
              { w: 'n', t: 'Tiết dạy chạy đúng giờ, phần hoạt động nhóm sôi nổi.' },
              { w: 'n', if: ['promise_lan', 'project_lan'], t: 'Lan trình bày hai phút về số liệu nhiệt độ Hà Nội, dẫn nguồn rõ ràng. Hội đồng dự giờ ghi chú lại.' }
            ],
            tip: 'Hỏi người có kinh nghiệm trước khi làm là cách học nghề nhanh nhất. Ở trường phổ thông, sinh hoạt tổ chuyên môn chính là nơi giáo viên học lẫn nhau.' }
        ] }
    ] },

    { title: 'Người đi trước', role: 'Ứng viên tổ trưởng chuyên môn',
      scenes: [
      { id: 't5', title: 'Giáo viên thực tập mới', bg: 'staffroom',
        lines: [
          { w: 'n', t: 'Ba năm sau, bạn được đề cử làm tổ trưởng chuyên môn Địa lí. Hôm nay trường đón một giáo viên thực tập mới: cô Thảo.' },
          { w: 'thao', t: '{Xung} ơi, em vừa dạy lớp 8C. Các em ồn quá, em nói mà không ai nghe… Em phải làm sao ạ?' },
          { w: 'n', if: 'calm', t: 'Bạn chợt nhớ tiết 4 lớp 8B năm nào — và khoảng lặng mười giây ấy.' },
          { w: 'n', if: 'shouted', t: 'Bạn chợt nhớ tiết 4 lớp 8B năm nào — tiếng quát của mình và cây bút rơi ở bàn đầu.' },
          { w: 'n', if: 'minh_bang', t: 'Bạn chợt nhớ tiết 4 lớp 8B năm nào — và gương mặt cúi gằm của Minh trên bục giảng.' },
          { w: 'n', if: 'ignored', t: 'Bạn chợt nhớ tiết 4 lớp 8B năm nào — khi mình cố nói to hơn tiếng ồn.' }
        ],
        q: 'Bạn giúp cô Thảo thế nào?',
        choices: [
          { t: 'Khuyên thẳng: "Cứ nghiêm vào, quát một trận là chúng sợ ngay."',
            fx: { tc: -10, tn: -5 },
            r: [
              { w: 'thao', t: 'Dạ… em sẽ thử ạ.' },
              { w: 'n', t: 'Tuần sau, lớp 8C im hơn. Nhưng cô Thảo trông mệt mỏi và ngại lên lớp.' }
            ],
            tip: 'Lời khuyên dựa trên nỗi sợ có thể "chữa cháy", nhưng không giúp giáo viên mới xây được phong cách riêng. Hướng dẫn tốt cần cụ thể và phù hợp với người được hướng dẫn.' },
          { t: 'Dự giờ một tiết của Thảo, rồi cùng ngồi lại góp ý cụ thể — như cô Mai từng làm với mình.',
            fx: { tc: 10, tn: 15, ql: 5, cm: 5 }, set: ['mentor'],
            r: [
              { w: 'n', bg: 'classroom', t: 'Bạn ngồi cuối lớp 8C — đúng chỗ cô Mai từng ngồi.' },
              { w: 'me', t: 'Em giảng rất chắc. Lần sau khi lớp ồn, thử dừng lại vài giây rồi nhắc ngắn thôi nhé.' },
              { w: 'thao', t: 'Em cảm ơn {xung}! Em ghi lại ngay ạ.' },
              { w: 'mai', t: 'Em làm giống cô ngày xưa thật đấy. Cô yên tâm giao tổ cho em rồi.' }
            ],
            tip: 'Từ người được hướng dẫn trở thành người hướng dẫn là bước thăng tiến tự nhiên của nghề giáo. Tổ trưởng chuyên môn dành nhiều thời gian dự giờ, góp ý và hỗ trợ đồng nghiệp trẻ.' },
          { t: 'Vào lớp xử lí hộ cho nhanh.',
            fx: { ql: 5, tc: -5, tn: -5 },
            r: [
              { w: 'n', t: 'Lớp 8C trật tự ngay khi bạn bước vào. Nhưng hôm sau không có bạn, các em lại ồn như cũ.' }
            ],
            tip: 'Làm hộ giải quyết được hôm nay, nhưng khiến giáo viên mới mất uy với lớp và không học được gì. Người quản lí giỏi giúp người khác tự làm được.' },
          { t: 'Bảo Thảo tự xoay xở, ai mới vào nghề cũng phải qua giai đoạn này.',
            fx: { tc: -10, tn: -10 },
            r: [
              { w: 'n', t: 'Thảo gật đầu, lặng lẽ ra về. Cuối tuần, cô gửi đơn xin đổi trường thực tập.' }
            ],
            tip: '"Tự bơi" từng là cách nhiều người vào nghề, nhưng nó làm mất đi những giáo viên trẻ có tiềm năng. Hỗ trợ đồng nghiệp là trách nhiệm của người đi trước.' }
        ] }
    ] }
  ],
  endings: [
    { min: 68, title: 'Tổ trưởng chuyên môn',
      text: 'Bạn được bổ nhiệm tổ trưởng chuyên môn Địa lí. Lớp 9B năm nào đã tốt nghiệp; vài em gửi thiệp về trường, nhắc lại những tiết học của bạn.' },
    { min: 52, title: 'Giáo viên vững vàng',
      text: 'Bạn chưa làm tổ trưởng lần này, nhưng là giáo viên được học sinh quý và đồng nghiệp tin. Nhà trường hẹn xem xét lại vào năm sau.' },
    { min: 0, title: 'Vẫn đang tìm nhịp nghề',
      text: 'Nghề giáo với bạn còn nhiều va vấp. Điều đó không có nghĩa là bạn không hợp — rất nhiều giáo viên giỏi đã bắt đầu như vậy. Thử chọn lại vài tình huống xem câu chuyện đổi khác thế nào nhé.' }
  ],
  fit: [
    'Bạn thấy vui khi giải thích một điều khó cho người khác hiểu.',
    'Bạn kiên nhẫn với sự tiến bộ chậm và chịu được việc lặp lại.',
    'Bạn bình tĩnh khi bị nhiều người cùng nhìn vào, cùng hỏi một lúc.'
  ],
  reality: [
    'Ngoài giờ lên lớp còn có soạn bài, chấm bài, họp tổ, sổ sách — nhiều việc diễn ra vào buổi tối.',
    'Giáo viên chủ nhiệm làm việc với phụ huynh thường xuyên, kể cả trong tình huống căng thẳng.',
    'Thăng tiến trong nghề thường theo hướng chuyên môn (giáo viên cốt cán, tổ trưởng) hơn là chức vụ quản lí.'
  ],
  admissions: {
    group: 'Khoa học giáo dục và đào tạo giáo viên',
    majors: [
      { name: 'Sư phạm Địa lí', code: '7140219' },
      { name: 'Sư phạm Lịch sử – Địa lí', code: '7140249' },
      { name: 'Giáo dục học', code: '7140101' }
    ],
    combos: [
      { code: 'C00', subjects: 'Ngữ văn, Lịch sử, Địa lí' },
      { code: 'C04', subjects: 'Ngữ văn, Toán, Địa lí' },
      { code: 'D15', subjects: 'Ngữ văn, Địa lí, Tiếng Anh' },
      { code: 'X74', subjects: 'Ngữ văn, Địa lí, Giáo dục kinh tế và pháp luật' }
    ],
    schools: [
      { name: 'Trường Đại học Sư phạm Hà Nội', url: 'https://hnue.edu.vn' },
      { name: 'Trường Đại học Sư phạm TP. Hồ Chí Minh', url: 'https://hcmue.edu.vn' },
      { name: 'Trường Đại học Sư phạm – Đại học Huế', url: 'https://dhsphue.edu.vn' },
      { name: 'Trường Đại học Sư phạm – Đại học Đà Nẵng', url: 'https://ued.udn.vn' },
      { name: 'Trường Đại học Tây Bắc', url: 'https://utb.edu.vn' }
    ],
    notes: [
      'Các ngành sư phạm có ngưỡng bảo đảm chất lượng đầu vào riêng do Bộ GD&ĐT công bố sau khi có điểm thi tốt nghiệp — thường cao hơn mức sàn chung.',
      'Sinh viên sư phạm có thể được hỗ trợ học phí và chi phí sinh hoạt nếu đáp ứng điều kiện và cam kết công tác trong ngành. Hỏi kỹ điều kiện hiện hành tại trường.',
      'Mỗi trường dùng tổ hợp khác nhau; các tổ hợp trên chỉ là những tổ hợp hay gặp.'
    ],
    prep: [
      'Học chắc Ngữ văn, Địa lí và một ngoại ngữ.',
      'Tập thuyết trình trước lớp, tham gia câu lạc bộ hoặc dạy kèm em nhỏ để biết mình có thích đứng lớp không.'
    ]
  }
},

/* =======================================================================
   2. HƯỚNG DẪN VIÊN DU LỊCH
   ======================================================================= */
{
  id: 'dulich',
  name: 'Hướng dẫn viên du lịch',
  field: 'Du lịch – Dịch vụ',
  place: 'Công ty Lữ hành Mây Trắng',
  blurb: 'Dẫn đoàn khắp ba miền, từ hướng dẫn viên thực tập đến người điều hành tour.',
  color: '#3FA7A3',
  ink: '#062B2A',
  mentor: 'tung',
  stats: [
    { id: 'gt', name: 'Giao tiếp',
      hi: 'Bạn khiến khách thấy dễ chịu, kể cả trong lúc mọi thứ không suôn sẻ.',
      mid: 'Bạn giao tiếp ổn, nhưng đôi lúc còn để cảm xúc của khách lấn át.',
      lo: 'Giao tiếp với đoàn đông là điểm cần luyện thêm: rõ ràng, chủ động, không đổ lỗi.' },
    { id: 'sc', name: 'Xử lí sự cố',
      hi: 'Bạn giữ được bình tĩnh và đặt an toàn của khách lên trước.',
      mid: 'Bạn xử lí được sự cố, nhưng thứ tự ưu tiên đôi khi chưa rõ.',
      lo: 'Sự cố trên tour là chuyện thường ngày. Hãy tập nghĩ: an toàn trước, lịch trình sau.' },
    { id: 'vh', name: 'Hiểu biết văn hoá',
      hi: 'Phần thuyết minh của bạn vừa hấp dẫn vừa chính xác.',
      mid: 'Bạn có kiến thức nền, cần thêm cách kể chuyện cuốn hút hơn.',
      lo: 'Kiến thức văn hoá – lịch sử là nền móng của nghề. Đừng thêm thắt điều mình chưa chắc.' },
    { id: 'tn', name: 'Tín nhiệm',
      hi: 'Công ty yên tâm giao đoàn lớn cho bạn.',
      mid: 'Công ty đang quan sát thêm trước khi giao tour khó.',
      lo: 'Bạn cần lấy lại niềm tin của công ty bằng sự minh bạch.' }
  ],
  cast: {
    tung: { name: 'Anh Tùng', look: { skin: '#C98E62', hair: '#1D1612', style: 'short', shirt: '#2F7D79', cap: '#F3E3B8' } },
    vy:   { name: 'Chị Vy',   look: { skin: '#F1C9A5', hair: '#5A3420', style: 'long', shirt: '#E2725B', glasses: true } },
    binh: { name: 'Bác Bình', look: { skin: '#D7A27B', hair: '#C9C4BD', style: 'short', shirt: '#8C6E54', old: true } }
  },
  mentorWords: {
    hi: 'Em làm như dân trong nghề lâu năm rồi đấy. Khách nhớ em không phải vì em nói hay, mà vì em khiến họ yên tâm.',
    mid: 'Tour nào cũng có sự cố. Em xử lí được, giờ tập xử lí sớm hơn và gọn hơn nhé.',
    lo: 'Chuyến này nhiều va vấp, nhưng anh ngày đầu cũng thế. Nhớ hai quy tắc anh dặn là được.'
  },
  chapters: [
    { title: 'Tour đầu tiên', role: 'Hướng dẫn viên thực tập',
      pass: 'Sau kỳ thực tập, anh Tùng gửi báo cáo tốt về công ty. Bạn được ký hợp đồng hướng dẫn viên chính thức.',
      retry: 'Kỳ thực tập còn vài điểm trừ. Công ty vẫn nhận bạn, nhưng yêu cầu đi kèm anh Tùng thêm hai tour trước khi dẫn đoàn riêng.',
      scenes: [
      { id: 'd1', title: 'Xe đón trễ', bg: 'street',
        lines: [
          { w: 'n', t: 'Chào mừng đến với Góc Nghề! Bạn đã chọn thử sức nghề Hướng dẫn viên du lịch. Hôm nay bạn là thực tập sinh của Công ty Lữ hành Mây Trắng, đi cùng đoàn 28 khách tour Hà Nội – Hạ Long hai ngày.' },
          { w: 'n', show: 'tung', t: 'Đây là anh Tùng, trưởng đoàn và cũng là người hướng dẫn của bạn.' },
          { w: 'tung', t: 'Quy tắc số một: khách lo thì mình không được lo theo. Quy tắc số hai: chưa hỏi công ty thì đừng hứa gì với khách.',
            note: 'Quy tắc 1: khách lo thì mình không lo theo. Quy tắc 2: chưa hỏi công ty thì đừng hứa gì.' },
          { w: 'n', t: '7 giờ 30. Xe đón đã trễ 40 phút vì tắc đường. Ở sảnh khách sạn, khách bắt đầu sốt ruột.' },
          { w: 'vy', t: 'Em ơi, xe đâu rồi? Bọn chị trả tiền để đi chơi chứ không phải để đứng chờ!' }
        ],
        q: 'Anh Tùng đang gọi cho nhà xe. Bạn làm gì với đoàn khách?',
        choices: [
          { t: 'Xin lỗi thật lòng, báo thời gian xe đến dự kiến, rồi kể chuyện về phố cổ cho khách đỡ sốt ruột.',
            fx: { gt: 10, sc: 5, vh: 5, tn: 10 }, set: ['calm_wait'],
            r: [
              { w: 'me', t: 'Em thành thật xin lỗi cả đoàn. Xe đang cách mình khoảng 15 phút. Trong lúc chờ, mọi người có biết vì sao phố cổ có nhiều phố tên "Hàng" không ạ?' },
              { w: 'n', t: 'Vài khách bật cười rồi xúm lại nghe. Mười lăm phút trôi qua nhanh hơn hẳn.' },
              { w: 'tung', t: 'Khá lắm. Em vừa biến thời gian chết thành một phần của tour.' }
            ],
            tip: 'Khách khó chịu nhất khi không biết chuyện gì đang xảy ra. Thông tin rõ ràng cộng một hoạt động nhỏ thường làm dịu căng thẳng nhanh hơn lời xin lỗi lặp đi lặp lại.' },
          { t: 'Giải thích rằng lỗi do tài xế đến muộn, không phải do công ty.',
            fx: { gt: -5, tn: -10 },
            r: [
              { w: 'vy', t: 'Lỗi ai thì bọn chị cũng đang phải đứng chờ!' },
              { w: 'n', t: 'Tài xế nghe được qua điện thoại của anh Tùng. Cả chuyến đi, không khí trên xe hơi gượng gạo.' }
            ],
            tip: 'Đổ lỗi khiến khách thấy đoàn thiếu đoàn kết. Với khách, hướng dẫn viên, tài xế và công ty là một.' },
          { t: 'Đứng im chờ anh Tùng xử lí, vì mình chỉ là thực tập sinh.',
            fx: { gt: -5, sc: -5 },
            r: [
              { w: 'n', t: 'Khách quay sang hỏi bạn liên tục, bạn chỉ biết đáp "em không rõ ạ".' },
              { w: 'tung', t: 'Thực tập nhưng khách vẫn coi em là người của đoàn. Lần sau cứ chủ động nhé.', note: 'Khách coi thực tập sinh cũng là người của đoàn — hãy chủ động.' }
            ],
            tip: 'Thực tập sinh không phải quyết mọi việc, nhưng vẫn có thể chủ động trấn an khách và cập nhật thông tin. Chủ động là phẩm chất được đánh giá cao trong ngành dịch vụ.' },
          { t: 'Hứa với khách sẽ tặng mỗi người một phần quà để bù lại.',
            fx: { gt: 5, tn: -10 }, set: ['promised_gift'],
            r: [
              { w: 'vy', t: 'Thế thì được!' },
              { w: 'n', t: 'Khách vui hẳn. Anh Tùng nhíu mày: tour này công ty không có ngân sách quà tặng.' },
              { w: 'tung', t: 'Quy tắc số hai em nhớ chứ?' }
            ],
            tip: 'Lời hứa làm khách vui ngay, nhưng nếu không thực hiện được, nó sẽ quay lại thành lời phàn nàn lớn hơn. Hướng dẫn viên chỉ hứa điều nằm trong quyền quyết định của mình.' }
        ] },

      { id: 'd2', title: 'Thuyết minh trên vịnh', bg: 'bay',
        lines: [
          { w: 'n', t: 'Chiều hôm đó, tàu ra giữa vịnh Hạ Long. Anh Tùng giao cho bạn phần thuyết minh đầu tiên.' },
          { w: 'tung', t: 'Mười phút thôi. Khách hay hỏi vì sao gọi là "Hạ Long" đấy.' }
        ],
        q: 'Bạn thuyết minh thế nào?',
        choices: [
          { t: 'Kể truyền thuyết rồng mẹ và đàn rồng con giáng xuống giúp dân đánh giặc, rồi nối sang việc vịnh được UNESCO ghi danh là Di sản thiên nhiên thế giới.',
            fx: { vh: 10, gt: 10, tn: 5 }, set: ['good_story'],
            r: [
              { w: 'n', t: 'Khách nhìn ra những đảo đá như đang tìm dấu vết của rồng. Một bạn nhỏ hỏi: "Rồng còn ở đây không ạ?"' },
              { w: 'tung', t: 'Có chuyện, có số liệu, lại tách bạch đâu là truyền thuyết. Chuẩn rồi.' }
            ],
            tip: 'Thuyết minh hay thường kết hợp câu chuyện với thông tin chính xác (vịnh Hạ Long được UNESCO công nhận lần đầu năm 1994). Hướng dẫn viên phải nói rõ đâu là truyền thuyết, đâu là sự thật lịch sử – khoa học.' },
          { t: 'Mở điện thoại, đọc nguyên văn một bài giới thiệu trên mạng.',
            fx: { gt: -10 },
            r: [
              { w: 'n', t: 'Gió biển thổi mạnh, giọng đọc đều đều chìm trong tiếng máy tàu. Vài khách quay đi chụp ảnh.' }
            ],
            tip: 'Thông tin đúng nhưng đọc như máy thì khách khó nhớ. Hướng dẫn viên thường học thuộc ý chính rồi kể lại bằng lời của mình, nhìn vào khách thay vì vào màn hình.' },
          { t: 'Thêm thắt chi tiết cho ly kỳ, kể cả những điều mình tự nghĩ ra.',
            fx: { gt: 5, vh: -10, tn: -5 }, set: ['made_up_story'],
            r: [
              { w: 'n', t: 'Khách rất thích. Nhưng một khách là giáo viên lịch sử hỏi lại nguồn, và bạn không trả lời được.' }
            ],
            tip: 'Bịa thông tin làm tour vui hơn trong chốc lát, nhưng ảnh hưởng uy tín của bạn và của điểm đến. Hiểu biết văn hoá – lịch sử chính xác là nền móng của nghề.' },
          { t: 'Nói ngắn gọn vài câu rồi gợi ý khách tự tra thêm trên mạng.',
            fx: { gt: -5, vh: -5, tn: -5 },
            r: [
              { w: 'n', t: 'Khách gật đầu cho qua. Anh Tùng phải cầm micro nói tiếp phần còn lại.' }
            ],
            tip: 'Thuyết minh là "sản phẩm" chính mà khách trả tiền cho hướng dẫn viên. Chuẩn bị nội dung cho từng điểm đến là việc làm thường xuyên của nghề.' }
        ] }
    ] },

    { title: 'Dẫn đoàn riêng', role: 'Hướng dẫn viên chính thức',
      pass: 'Đánh giá của khách sau tour đạt điểm cao. Công ty bắt đầu giao cho bạn những tour dài ngày và đoàn đông.',
      retry: 'Tour kết thúc với vài phản hồi chưa tốt. Công ty yêu cầu bạn viết báo cáo rút kinh nghiệm trước tour tiếp theo.',
      scenes: [
      { id: 'd3', title: 'Trưa nắng ở Hội An', bg: 'hoian',
        lines: [
          { w: 'n', t: 'Bạn được nhận làm hướng dẫn viên chính thức. Tour riêng đầu tiên: Đà Nẵng – Hội An ba ngày, 30 khách.' },
          { w: 'n', t: '12 giờ trưa ở phố cổ Hội An, trời nắng gắt. Bác Bình, 72 tuổi, bỗng choáng váng phải ngồi xuống bậc thềm.' },
          { w: 'binh', t: 'Bác… chóng mặt quá cháu ạ.' }
        ],
        q: 'Cả đoàn đang chờ đi tiếp. Bạn làm gì?',
        choices: [
          { t: 'Đưa bác vào chỗ mát, cho uống nước, gọi cơ sở y tế gần nhất, rồi báo công ty để điều phối đoàn.',
            fx: { sc: 15, tn: 10, gt: 5 }, set: ['handled_heat'],
            r: [
              { w: 'n', t: 'Nhân viên y tế đến sau mười phút: bác bị say nắng nhẹ, nghỉ ngơi là ổn. Bạn thu xếp cho bác về khách sạn bằng taxi cùng người nhà.' },
              { w: 'binh', t: 'Cảm ơn cháu nhé, may mà có cháu.' },
              { w: 'tung', if: 'calm_wait', t: '(gọi điện) Bình tĩnh y như hôm chờ xe ở Hà Nội nhỉ. Tốt lắm.' }
            ],
            tip: 'An toàn của khách luôn đặt trước lịch trình. Nhiều công ty yêu cầu hướng dẫn viên có kiến thức sơ cứu cơ bản và lưu sẵn danh bạ cơ sở y tế dọc tuyến.' },
          { t: 'Để bác ngồi nghỉ một mình, hẹn quay lại đón sau khi dẫn đoàn tham quan xong.',
            fx: { sc: -15, tn: -15 },
            r: [
              { w: 'n', t: 'Bốn mươi phút sau bạn quay lại, bác Bình mệt hơn hẳn. Người nhà rất bức xúc.' }
            ],
            tip: 'Để khách có dấu hiệu sức khoẻ bất thường ở một mình là rủi ro lớn — cho khách và cho cả công ty.' },
          { t: 'Huỷ toàn bộ chương trình buổi chiều, đưa cả đoàn về khách sạn.',
            fx: { gt: -5, tn: -5 },
            r: [
              { w: 'n', t: 'Bác Bình được chăm sóc, nhưng 29 khách còn lại mất một buổi tham quan và không mấy vui.' }
            ],
            tip: 'Ưu tiên an toàn là đúng hướng. Nhưng xử lí sự cố tốt là bảo vệ người gặp nạn mà vẫn giữ được trải nghiệm cho những người còn lại.' },
          { t: 'Gọi người nhà của bác để hỏi ý kiến trước, rồi mới quyết định.',
            fx: { sc: -5, gt: 5 },
            r: [
              { w: 'n', t: 'Người nhà không nghe máy. Năm phút trôi qua, bác vẫn ngồi giữa trời nắng.' }
            ],
            tip: 'Báo cho người nhà là cần, nhưng sau khi khách đã ở nơi an toàn. Trong tình huống sức khoẻ, thứ tự ưu tiên rất quan trọng.' }
        ] },

      { id: 'd4', title: 'Bữa tối không như ý', bg: 'restaurant',
        lines: [
          { w: 'n', t: 'Tối thứ hai, bữa ăn ở nhà hàng do công ty đặt trước không như mong đợi: món nguội, phục vụ chậm.' },
          { w: 'n', t: 'Trong đoàn có chị Vy — vị khách từng đi tour Hạ Long năm trước.' },
          { w: 'vy', if: 'promised_gift', t: 'Lại là em à? Lần trước em hứa quà mà rốt cuộc chẳng thấy đâu. Giờ bữa ăn lại thế này!' },
          { w: 'vy', if: 'calm_wait', t: 'Chị đặt tour này vì nhớ em kể chuyện phố Hàng hôm trước đấy. Nhưng bữa tối nay thì… em xem giúp chị.' },
          { w: 'vy', not: ['promised_gift', 'calm_wait'], t: 'Em ơi, món nguội hết rồi, đợi mãi mới có bát canh.' }
        ],
        q: 'Bạn xử lí lời phàn nàn thế nào?',
        choices: [
          { t: 'Ghi nhận, trao đổi ngay với quản lí nhà hàng để hâm nóng hoặc đổi món, sau đó báo công ty để rút kinh nghiệm với đối tác.',
            fx: { gt: 10, sc: 10, tn: 10 },
            r: [
              { w: 'n', t: 'Mười phút sau, món nóng được mang ra, nhà hàng tặng thêm đĩa trái cây. Bạn ghi sự việc vào báo cáo tour.' },
              { w: 'vy', if: 'promised_gift', t: 'Ừ, lần này em làm đâu ra đấy. Chị bỏ qua chuyện cũ.' },
              { w: 'vy', not: 'promised_gift', t: 'Thế mới là dịch vụ chứ. Cảm ơn em.' }
            ],
            tip: 'Xử lí phàn nàn hiệu quả gồm lắng nghe, hành động ngay trong khả năng của mình, và báo cáo để sự việc không lặp lại. Làm việc với đối tác (nhà hàng, khách sạn, nhà xe) chiếm phần lớn công việc của hướng dẫn viên.' },
          { t: 'Giải thích rằng nhà hàng do công ty chọn, mình không chịu trách nhiệm.',
            fx: { gt: -10, tn: -10 },
            r: [
              { w: 'vy', t: 'Thế em đi theo đoàn để làm gì?' },
              { w: 'n', t: 'Tối đó, một khách để lại đánh giá một sao trên trang của công ty.' }
            ],
            tip: 'Với khách, hướng dẫn viên là gương mặt đại diện của cả công ty. Nhận trách nhiệm xử lí không có nghĩa là nhận lỗi về mình.' },
          { t: 'Tự bỏ tiền túi gọi thêm món cho cả đoàn.',
            fx: { gt: 5, sc: -5, tn: -5 },
            r: [
              { w: 'n', t: 'Khách vui, nhưng bạn mất gần nửa tiền công tour. Nhà hàng thì không biết mình cần cải thiện gì.' }
            ],
            tip: 'Bỏ tiền túi giải quyết được bữa tối nay nhưng không giải quyết vấn đề gốc, và không bền vững. Những chi phí phát sinh nên được báo và xử lí qua công ty.' },
          { t: 'Đưa cả đoàn sang một nhà hàng quen để nhận tiền hoa hồng.',
            fx: { gt: -5, tn: -15 }, set: ['commission'],
            r: [
              { w: 'n', t: 'Bữa ăn ổn hơn. Nhưng công ty phát hiện bạn tự ý đổi nhà hàng mà không báo, lại nhận hoa hồng riêng.' }
            ],
            tip: 'Tự ý thay đổi dịch vụ để hưởng lợi cá nhân là vi phạm cam kết với công ty và với khách. Minh bạch tài chính là yêu cầu bắt buộc của nghề.' }
        ] }
    ] },

    { title: 'Người cầm lái', role: 'Trưởng nhóm điều hành tour',
      scenes: [
      { id: 'd5', title: 'Bão ngoài khơi', bg: 'office',
        lines: [
          { w: 'n', t: 'Hai năm sau, bạn làm trưởng nhóm điều hành tour. Tuần tới có tour Phú Quốc bốn ngày, 45 khách đã thanh toán. Dự báo cho thấy một cơn bão có thể đi vào khu vực đúng những ngày đó.' },
          { w: 'tung', t: 'Chuyện này em quyết. Anh chỉ hỏi: ngày xưa anh dặn em hai quy tắc gì nhỉ?' },
          { w: 'n', if: 'promised_gift', t: 'Bạn nhớ lại món quà từng hứa mà không thể giữ lời.' },
          { w: 'n', if: 'handled_heat', t: 'Bạn nhớ lại buổi trưa nắng ở Hội An: an toàn trước, lịch trình sau.' }
        ],
        q: 'Bạn quyết định thế nào?',
        choices: [
          { t: 'Thông báo sớm cho khách, đưa ra phương án đổi ngày hoặc hoàn tiền theo hợp đồng, làm việc ngay với hãng bay và khách sạn.',
            fx: { sc: 15, tn: 15, gt: 10 },
            r: [
              { w: 'n', t: 'Vài khách tiếc nuối, nhưng phần lớn chọn đổi lịch. Cơn bão đi đúng hướng dự báo. Không ai gặp nguy hiểm.' },
              { w: 'tung', t: 'Người điều hành giỏi là người dám quyết trước khi mọi chuyện trở nên rõ ràng.' }
            ],
            tip: 'Điều hành tour là cân bằng giữa an toàn, quyền lợi của khách và chi phí. Thông báo sớm, minh bạch giúp giữ uy tín công ty kể cả khi tour bị hoãn.' },
          { t: 'Giữ nguyên lịch vì đã thu tiền; huỷ thì công ty lỗ.',
            fx: { sc: -15, tn: -15 },
            r: [
              { w: 'n', t: 'Đoàn bị kẹt hai ngày ở khách sạn vì chuyến bay bị huỷ. Khách phàn nàn và đòi bồi thường.' }
            ],
            tip: 'Đặt doanh thu lên trước an toàn thường dẫn tới thiệt hại lớn hơn — cả tiền bạc lẫn uy tín.' },
          { t: 'Nhắn cho khách tự quyết định đi hay không.',
            fx: { sc: -5, gt: -5, tn: -5 },
            r: [
              { w: 'n', t: 'Mỗi khách hiểu một kiểu. Nhóm điều hành phải xử lí 45 cuộc gọi với 45 yêu cầu khác nhau.' }
            ],
            tip: 'Trao quyền lựa chọn cho khách là tốt, nhưng cần đi kèm thông tin đầy đủ và phương án cụ thể. Người điều hành có trách nhiệm đưa ra khuyến nghị.' },
          { t: 'Chờ đến sát ngày khởi hành mới quyết, biết đâu bão đổi hướng.',
            fx: { sc: -10, tn: -5 },
            r: [
              { w: 'n', t: 'Hai ngày trước giờ bay, bão vẫn đi thẳng. Đổi vé gấp tốn gấp đôi chi phí.' }
            ],
            tip: 'Chờ đợi thêm thông tin đôi khi hợp lý, nhưng mọi phương án đều đắt dần theo thời gian. Ra quyết định khi chưa chắc chắn là kỹ năng cốt lõi của người quản lí.' }
        ] }
    ] }
  ],
  endings: [
    { min: 68, title: 'Trưởng phòng điều hành',
      text: 'Bạn được đề bạt trưởng phòng điều hành tour. Chị Vy giờ là khách quen, năm nào cũng đặt tour và hỏi: "Lần này em có dẫn không?"' },
    { min: 52, title: 'Hướng dẫn viên được khách tin chọn',
      text: 'Bạn chưa lên vị trí quản lí, nhưng có nhiều khách quen gọi tên. Công ty xếp bạn vào nhóm hướng dẫn viên cho đoàn đặc biệt.' },
    { min: 0, title: 'Vẫn đang tìm nhịp nghề',
      text: 'Nghề dẫn đoàn còn nhiều điều bạn chưa quen. Thử chọn lại vài tình huống để xem một quyết định khác thay đổi chuyến đi ra sao.' }
  ],
  fit: [
    'Bạn thích gặp người mới và thấy có năng lượng khi nói chuyện với đám đông.',
    'Bạn chịu được lịch làm việc thất thường, đi xa nhiều ngày, làm cả cuối tuần, ngày lễ.',
    'Bạn tò mò về lịch sử, văn hoá và thích kể lại cho người khác.'
  ],
  reality: [
    'Mùa cao điểm (hè, lễ Tết) là lúc nghề bận nhất — trùng với lúc người khác nghỉ ngơi.',
    'Phần lớn thời gian là lo hậu cần: xe, phòng, bữa ăn, giờ giấc, chứ không chỉ thuyết minh.',
    'Muốn hành nghề hướng dẫn viên cần có thẻ hướng dẫn viên theo Luật Du lịch; dẫn khách quốc tế còn đòi hỏi ngoại ngữ thành thạo.'
  ],
  admissions: {
    group: 'Du lịch, khách sạn, thể thao và dịch vụ cá nhân',
    majors: [
      { name: 'Quản trị dịch vụ du lịch và lữ hành', code: '7810103' },
      { name: 'Du lịch', code: '7810101' },
      { name: 'Quản trị khách sạn', code: '7810201' }
    ],
    combos: [
      { code: 'D01', subjects: 'Toán, Ngữ văn, Tiếng Anh' },
      { code: 'C00', subjects: 'Ngữ văn, Lịch sử, Địa lí' },
      { code: 'D14', subjects: 'Ngữ văn, Lịch sử, Tiếng Anh' },
      { code: 'D15', subjects: 'Ngữ văn, Địa lí, Tiếng Anh' },
      { code: 'A01', subjects: 'Toán, Vật lí, Tiếng Anh' }
    ],
    schools: [
      { name: 'Trường Đại học Khoa học Xã hội và Nhân văn – ĐHQG Hà Nội', url: 'https://ussh.vnu.edu.vn' },
      { name: 'Trường Đại học Khoa học Xã hội và Nhân văn – ĐHQG TP.HCM', url: 'https://hcmussh.edu.vn' },
      { name: 'Trường Du lịch – Đại học Huế', url: 'https://hat.hueuni.edu.vn' },
      { name: 'Trường Đại học Văn hoá Hà Nội', url: 'https://huc.edu.vn' },
      { name: 'Trường Đại học Sư phạm Hà Nội (ngành Quản trị dịch vụ du lịch và lữ hành)', url: 'https://hnue.edu.vn' }
    ],
    notes: [
      'Nhiều trường đang ưu tiên tổ hợp có ngoại ngữ cho nhóm ngành du lịch; không phải trường nào cũng còn xét khối C00.',
      'Ngoài đại học, có thể học cao đẳng/trung cấp nghề du lịch rồi thi lấy thẻ hướng dẫn viên.'
    ],
    prep: [
      'Đầu tư ngoại ngữ sớm (tiếng Anh và một ngoại ngữ thứ hai nếu có thể).',
      'Tham gia hoạt động tình nguyện, dẫn đoàn tham quan của trường, câu lạc bộ MC – thuyết trình.'
    ]
  }
},

/* =======================================================================
   3. NHÂN VIÊN NGÂN HÀNG
   ======================================================================= */
{
  id: 'nganhang',
  name: 'Nhân viên ngân hàng',
  field: 'Tài chính',
  place: 'Ngân hàng Sen Vàng',
  blurb: 'Từ quầy giao dịch đến thẩm định khoản vay và dẫn dắt một nhóm.',
  color: '#3D6FB6',
  ink: '#08193A',
  mentor: 'ha',
  stats: [
    { id: 'ct', name: 'Cẩn trọng',
      hi: 'Bạn tôn trọng quy trình và không để sai sót bị che đi.',
      mid: 'Bạn cẩn thận ở mức cơ bản, nhưng đôi khi vẫn muốn "cho nhanh".',
      lo: 'Trong ngành tài chính, cẩn trọng và trung thực là điều kiện tiên quyết. Đây là điểm cần chú ý nhất.' },
    { id: 'pt', name: 'Phân tích số liệu',
      hi: 'Bạn biết đi tìm sự thật đằng sau những con số.',
      mid: 'Bạn đọc được số liệu, cần thêm thói quen kiểm chứng.',
      lo: 'Hãy tập hỏi "con số này từ đâu ra?" trước khi tin nó.' },
    { id: 'kh', name: 'Chăm sóc khách hàng',
      hi: 'Khách hàng tin bạn vì bạn tư vấn đúng nhu cầu của họ.',
      mid: 'Bạn lịch sự với khách, nhưng chưa thật sự hiểu nhu cầu của họ.',
      lo: 'Khách hàng cảm thấy bị bỏ qua hoặc bị ép. Lắng nghe nhiều hơn là bước đầu tiên.' },
    { id: 'tn', name: 'Tín nhiệm',
      hi: 'Cấp trên yên tâm giao những hồ sơ quan trọng cho bạn.',
      mid: 'Cấp trên đang theo dõi thêm trước khi giao trách nhiệm lớn.',
      lo: 'Bạn cần lấy lại niềm tin bằng sự minh bạch trong từng giao dịch.' }
  ],
  cast: {
    ha:   { name: 'Chị Hà',  look: { skin: '#EBBE98', hair: '#1E1412', style: 'bob', shirt: '#1F3B66', collar: true } },
    tu:   { name: 'Bà Tư',   look: { skin: '#DDA984', hair: '#D8D4CE', style: 'bun', shirt: '#7E5AA6', old: true } },
    ngoc: { name: 'Ngọc',    look: { skin: '#F2CCAA', hair: '#2E1B12', style: 'long', shirt: '#F0A24B' } },
    quan: { name: 'Anh Quân', look: { skin: '#D19A70', hair: '#1B1411', style: 'spiky', shirt: '#4E7A3E' } },
    khoa: { name: 'Khoa',    look: { skin: '#E6B48C', hair: '#20160F', style: 'short', shirt: '#E8EEF6', tie: '#1F3B66', glasses: true } }
  },
  mentorWords: {
    hi: 'Em làm việc đúng chất người ngân hàng: chắc chắn, rõ ràng, và khách tin em. Chị yên tâm.',
    mid: 'Nghiệp vụ em nắm được rồi. Giờ tập thêm thói quen: chậm một nhịp, kiểm tra thêm một lần.',
    lo: 'Ngành mình sai một ly đi một dặm em ạ. Không sao, mình cùng xem lại từng bước.'
  },
  chapters: [
    { title: 'Quầy giao dịch', role: 'Giao dịch viên thực tập',
      pass: 'Kết thúc thực tập, chị Hà đề xuất ký hợp đồng chính thức. Bạn được chuyển sang khối khách hàng cá nhân.',
      retry: 'Kỳ thực tập còn vài điểm cần lưu ý. Ngân hàng vẫn nhận bạn, kèm yêu cầu hoàn thành thêm khoá đào tạo về tuân thủ.',
      scenes: [
      { id: 'b1', title: 'Lệch quỹ cuối ngày', bg: 'bank',
        lines: [
          { w: 'n', t: 'Chào mừng đến với Góc Nghề! Bạn đã chọn thử sức nghề Nhân viên ngân hàng. Hôm nay bạn là giao dịch viên thực tập tại một phòng giao dịch của Ngân hàng Sen Vàng.' },
          { w: 'n', show: 'ha', t: 'Đây là chị Hà, trưởng phòng giao dịch và là người hướng dẫn bạn.' },
          { w: 'ha', t: 'Ở ngân hàng, lệch một đồng cũng là lệch. Có gì bất thường thì báo chị ngay, đừng tự xử lí.',
            note: 'Lệch một đồng cũng là lệch. Có gì bất thường thì báo chị Hà ngay.' },
          { w: 'n', t: '17 giờ, kiểm quỹ cuối ngày. Quỹ của bạn thiếu 200.000 đồng so với sổ sách.' }
        ],
        q: 'Bạn sẽ làm gì?',
        choices: [
          { t: 'Báo ngay cho chị Hà, rồi cùng rà soát lại từng giao dịch trong ngày.',
            fx: { ct: 10, tn: 10, pt: 5 }, set: ['reported_cash'],
            r: [
              { w: 'n', t: 'Rà đến giao dịch thứ 37, bạn phát hiện mình đã chi nhầm 200.000 đồng cho một khách. Chị Hà gọi điện, khách vui vẻ hẹn mang trả.' },
              { w: 'ha', t: 'Thấy chưa, báo sớm thì tìm ra sớm.' }
            ],
            tip: 'Quy trình kiểm quỹ và báo cáo sai lệch tồn tại để bảo vệ cả ngân hàng lẫn nhân viên. Cẩn trọng, trung thực là yêu cầu đầu tiên của nghề tài chính.' },
          { t: 'Tự bỏ tiền túi bù vào cho khớp, không ai biết.',
            fx: { ct: -10, tn: -5 }, set: ['covered_cash'],
            r: [
              { w: 'n', t: 'Quỹ khớp. Nhưng nguyên nhân chi nhầm vẫn còn đó — tuần sau, chuyện tương tự lặp lại.' }
            ],
            tip: 'Tự bù tiền che được lỗi nhưng không tìm ra nguyên nhân, và về quy trình vẫn là giấu sai lệch. Ngân hàng cần biết sai sót để sửa quy trình.' },
          { t: 'Sửa sổ sách cho khớp với số tiền thực có.',
            fx: { ct: -20, tn: -15 }, set: ['edited_book'],
            r: [
              { w: 'n', t: 'Hôm sau, bộ phận kiểm soát phát hiện chênh lệch trên hệ thống. Bạn bị lập biên bản.' },
              { w: 'ha', t: 'Sai sót thì sửa được. Sửa sổ thì là chuyện khác hẳn em ạ.', note: 'Sai sót thì sửa được, sửa sổ sách là vi phạm.' }
            ],
            tip: 'Chỉnh số liệu để che sai lệch là vi phạm nghiêm trọng trong ngành ngân hàng, có thể dẫn đến kỷ luật hoặc trách nhiệm pháp lý.' },
          { t: 'Cho rằng ca trước bàn giao thiếu, ghi chú như vậy rồi về.',
            fx: { ct: -5, tn: -10 },
            r: [
              { w: 'n', t: 'Đồng nghiệp ca trước bị gọi lên giải trình oan. Cuối cùng, camera cho thấy lỗi nằm ở quầy của bạn.' }
            ],
            tip: 'Đổ lỗi khi chưa kiểm tra làm tổn hại tinh thần đồng đội. Trong môi trường nhiều quy trình như ngân hàng, mọi giao dịch đều để lại dấu vết.' }
        ] },

      { id: 'b2', title: 'Cuộc gọi đáng ngờ', bg: 'bank',
        lines: [
          { w: 'n', t: 'Một tuần sau. Bà Tư, khách quen đã ngoài 70, đến quầy với vẻ vội vã.' },
          { w: 'tu', t: 'Cháu ơi, rút cho bà 50 triệu trong sổ tiết kiệm, chuyển vào tài khoản này. Có anh công an gọi bảo bà dính vào một vụ án, phải chuyển tiền "tạm giữ" ngay không thì bị bắt…' },
          { w: 'n', t: 'Bà vừa nói vừa nắm chặt chiếc điện thoại vẫn đang trong cuộc gọi.' }
        ],
        q: 'Bạn sẽ làm gì?',
        choices: [
          { t: 'Mời bà ngồi, nhẹ nhàng giải thích đây là dấu hiệu lừa đảo, đề nghị gọi người thân để xác minh, và báo chị Hà.',
            fx: { kh: 15, ct: 10, tn: 10 }, set: ['saved_tu'],
            r: [
              { w: 'me', t: 'Bà ơi, công an không yêu cầu chuyển tiền qua điện thoại đâu ạ. Mình gọi cho con cháu bà hỏi thử nhé?' },
              { w: 'n', t: 'Cháu trai bà Tư — anh Quân — vội chạy đến. Cuộc gọi kia tắt ngay khi nghe thấy giọng nhân viên ngân hàng.' },
              { w: 'tu', t: 'May quá… Bà cảm ơn cháu.' }
            ],
            tip: 'Nhân viên ngân hàng thường là "chốt chặn" cuối cùng trong nhiều vụ lừa đảo. Giao dịch viên được đào tạo để nhận biết dấu hiệu bất thường và can thiệp khéo léo, tôn trọng khách.' },
          { t: 'Làm theo yêu cầu, vì đó là tiền của bà và bà đã quyết.',
            fx: { ct: -15, kh: -10, tn: -10 },
            r: [
              { w: 'n', t: 'Ba ngày sau, gia đình bà Tư đến ngân hàng báo bị lừa. Số tiền đã bị chuyển qua nhiều tài khoản khác.' }
            ],
            tip: 'Tôn trọng quyết định của khách là đúng, nhưng khi có dấu hiệu lừa đảo rõ ràng, nhân viên có trách nhiệm cảnh báo và báo cáo theo quy trình.' },
          { t: 'Từ chối thẳng, không giải thích gì thêm.',
            fx: { ct: 5, kh: -10 },
            r: [
              { w: 'tu', t: 'Sao cháu lại không cho bà rút tiền của bà?!' },
              { w: 'n', t: 'Bà giận dữ bỏ về — và có thể sẽ đi rút ở một chi nhánh khác.' }
            ],
            tip: 'Chặn giao dịch mà không giải thích khiến khách mất lòng tin và vẫn có thể bị lừa ở nơi khác. Bảo vệ khách cần đi cùng sự kiên nhẫn.' },
          { t: 'Khuyên bà về nhà suy nghĩ thêm rồi quay lại.',
            fx: { kh: -5 },
            r: [
              { w: 'n', t: 'Bà về. Nhưng kẻ gian vẫn tiếp tục gọi, và bà không biết nên tin ai.' }
            ],
            tip: 'Trì hoãn chưa đủ để bảo vệ khách. Kẻ lừa đảo thường tạo áp lực thời gian — điều khách cần là được giải thích rõ và kết nối với người thân.' }
        ] }
    ] },

    { title: 'Chỉ tiêu và khách hàng', role: 'Chuyên viên quan hệ khách hàng',
      pass: 'Cuối năm, bạn được đánh giá hoàn thành tốt nhiệm vụ. Ban giám đốc chi nhánh để ý đến bạn cho vị trí trưởng nhóm.',
      retry: 'Năm đầu ở vị trí mới còn vài hồ sơ phải xem lại. Chi nhánh yêu cầu bạn kèm cặp thêm với chị Hà.',
      scenes: [
      { id: 'b3', title: 'Chiếc thẻ đầu tiên', bg: 'office',
        lines: [
          { w: 'n', t: 'Bạn được nhận chính thức, chuyển sang làm chuyên viên quan hệ khách hàng cá nhân. Cuối quý, nhóm còn thiếu 5 hợp đồng bảo hiểm để đạt chỉ tiêu.' },
          { w: 'n', t: 'Ngọc, sinh viên năm cuối, đến mở thẻ tín dụng đầu tiên.' },
          { w: 'ngoc', t: 'Em chỉ cần một cái thẻ để mua sắm online thôi ạ. Phí bao nhiêu hả {xung}?' }
        ],
        q: 'Bạn tư vấn thế nào?',
        choices: [
          { t: 'Tư vấn đúng nhu cầu: nói rõ phí, lãi suất, hạn thanh toán; giới thiệu bảo hiểm như một lựa chọn không bắt buộc.',
            fx: { kh: 10, ct: 10, tn: 5 }, set: ['honest_sale'],
            r: [
              { w: 'n', t: 'Ngọc mở thẻ, chưa mua bảo hiểm. Hai tháng sau, em giới thiệu ba người bạn đến mở tài khoản.' },
              { w: 'ngoc', t: '{Xung} giải thích dễ hiểu ghê, em kể với bạn em hết rồi.' }
            ],
            tip: 'Tư vấn trung thực có thể chậm đạt chỉ tiêu hơn, nhưng xây được lòng tin lâu dài. Áp lực chỉ tiêu (KPI) là thực tế của nhiều vị trí ngân hàng — người theo nghề nên biết trước điều này.' },
          { t: 'Nói rằng phải mua kèm bảo hiểm mới mở được thẻ.',
            fx: { ct: -15, kh: -10, tn: -10 }, set: ['forced_ins'],
            r: [
              { w: 'n', t: 'Ngọc ký vì tưởng đó là bắt buộc. Một tháng sau, em gửi khiếu nại khi phát hiện không phải vậy.' }
            ],
            tip: 'Ép buộc khách hàng mua bảo hiểm dưới bất kỳ hình thức nào là hành vi bị pháp luật về kinh doanh bảo hiểm nghiêm cấm, và làm tổn hại uy tín ngân hàng.' },
          { t: 'Không nhắc gì đến bảo hiểm, mở thẻ cho nhanh.',
            fx: { kh: 5 },
            r: [
              { w: 'n', t: 'Ngọc hài lòng. Còn nhóm của bạn vẫn thiếu chỉ tiêu; cuối quý, chị Hà phải giải trình.' }
            ],
            tip: 'Tránh hẳn không vi phạm gì, nhưng bỏ qua cơ hội tư vấn — vốn là phần việc của chuyên viên. Giới thiệu sản phẩm phù hợp, minh bạch là kỹ năng cần có.' },
          { t: 'Tạo áp lực: "Ưu đãi chỉ có hôm nay thôi, ký luôn đi em."',
            fx: { kh: -5, ct: -5, tn: -5 },
            r: [
              { w: 'n', t: 'Ngọc ngập ngừng, xin về hỏi bố mẹ. Em không quay lại.' }
            ],
            tip: 'Tạo áp lực thời gian có thể chốt được hợp đồng, nhưng khách thường thấy bị dồn ép. Trong tài chính, quyết định vội vàng hay dẫn đến khiếu nại về sau.' }
        ] },

      { id: 'b4', title: 'Hồ sơ vay vốn', bg: 'cafe',
        lines: [
          { w: 'n', t: 'Một chủ quán cà phê nhỏ muốn vay 500 triệu đồng để mở thêm chi nhánh.' },
          { w: 'quan', if: 'saved_tu', t: 'Chào {xung}! Em là Quân, cháu bà Tư đây — hôm trước nhờ {xung} mà bà em không mất tiền. Nay em đến vay vốn, mong {xung} hỗ trợ.' },
          { w: 'quan', not: 'saved_tu', t: 'Chào {xung}, em là Quân. Em muốn vay vốn mở thêm chi nhánh quán cà phê.' },
          { w: 'n', t: 'Báo cáo doanh thu anh tự lập trông rất đẹp — đẹp hơn hẳn mức thường thấy ở các quán cùng quy mô.' }
        ],
        q: 'Bạn thẩm định hồ sơ thế nào?',
        choices: [
          { t: 'Đề nghị cung cấp sao kê tài khoản, đến quán quan sát lượng khách, đối chiếu chi phí thực tế.',
            fx: { pt: 15, ct: 10, tn: 10 }, set: ['due_diligence'],
            r: [
              { w: 'n', t: 'Số liệu thực tế thấp hơn báo cáo khoảng 30%, nhưng dòng tiền vẫn đều. Bạn đề xuất cho vay 300 triệu — mức phù hợp với khả năng trả nợ.' },
              { w: 'quan', t: 'Thấp hơn em mong, nhưng {xung} giải thích rõ thế này thì em yên tâm.' }
            ],
            tip: 'Thẩm định tín dụng là đi tìm sự thật đằng sau con số: sao kê, khảo sát thực tế, so sánh với các cơ sở cùng ngành. Cho vay quá khả năng trả nợ hại cả ngân hàng lẫn khách hàng.' },
          { t: 'Duyệt nhanh theo báo cáo, vì khách có vẻ đáng tin.',
            fx: { ct: -15, pt: -10, tn: -10 }, set: ['quick_loan'],
            r: [
              { w: 'n', t: 'Sáu tháng sau, quán thứ hai vắng khách. Khoản vay bắt đầu trễ hạn.' }
            ],
            tip: 'Cảm tình không thay được số liệu. Nợ xấu ảnh hưởng đến kết quả của cả chi nhánh và có thể kéo theo trách nhiệm của người thẩm định.' },
          { t: 'Từ chối ngay vì sổ sách tự lập, không đáng tin.',
            fx: { ct: 5, kh: -10, pt: -5 },
            r: [
              { w: 'n', t: 'Anh Quân sang ngân hàng khác và được vay. Bạn mất một khách hàng có tiềm năng.' }
            ],
            tip: 'Thận trọng là đúng, nhưng chuyên viên giỏi tìm cách xác minh thay vì từ chối ngay. Hộ kinh doanh nhỏ thường chưa có sổ sách chuẩn — đó là lúc cần kỹ năng phân tích.' },
          { t: 'Đề xuất vay 700 triệu — nhiều hơn mức anh cần — để đạt chỉ tiêu dư nợ.',
            fx: { pt: -10, ct: -15, tn: -10 },
            r: [
              { w: 'n', t: 'Anh Quân vui vẻ nhận. Một năm sau, áp lực trả nợ khiến anh phải bán bớt quán.' }
            ],
            tip: 'Đẩy khách vay vượt nhu cầu để chạy chỉ tiêu là rủi ro cho cả hai bên. Cho vay có trách nhiệm là nguyên tắc nghề nghiệp của người làm tín dụng.' }
        ] }
    ] },

    { title: 'Trưởng nhóm', role: 'Trưởng nhóm giao dịch',
      scenes: [
      { id: 'b5', title: 'Người mới lệch quỹ', bg: 'bank',
        lines: [
          { w: 'n', t: 'Ba năm sau, bạn là trưởng nhóm giao dịch. Chiều nay, Khoa — giao dịch viên mới — lệch quỹ 500.000 đồng và đang rất hoảng.' },
          { w: 'khoa', t: '{Xung} ơi, em kiểm ba lần rồi vẫn thiếu… Em có nên tự bù vào không ạ?' },
          { w: 'n', if: 'reported_cash', t: 'Bạn nhớ lại buổi chiều năm ấy, khi chị Hà ngồi rà cùng bạn đến giao dịch thứ 37.' },
          { w: 'n', if: 'covered_cash', t: 'Bạn nhớ lại lần mình tự bỏ tiền túi bù quỹ — và lỗi cũ lặp lại vào tuần sau.' },
          { w: 'n', if: 'edited_book', t: 'Bạn nhớ lại tờ biên bản năm nào, chỉ vì sửa vài con số trong sổ.' }
        ],
        q: 'Bạn hướng dẫn Khoa thế nào?',
        choices: [
          { t: 'Trấn an Khoa, cùng rà soát từng giao dịch theo đúng quy trình, rồi báo cáo kết quả.',
            fx: { ct: 10, tn: 15, kh: 5, pt: 5 },
            r: [
              { w: 'n', t: 'Hai người tìm ra một giao dịch nhập nhầm số. Khoa thở phào.' },
              { w: 'khoa', t: 'Em sẽ nhớ cách {xung} làm hôm nay.' },
              { w: 'ha', t: 'Em dạy người mới giống chị ngày xưa thật đấy.' }
            ],
            tip: 'Trưởng nhóm giỏi không chỉ vững nghiệp vụ mà còn tạo môi trường để nhân viên dám báo sai sót. Sai sót được báo sớm thì rủi ro nhỏ.' },
          { t: 'Bảo Khoa tự bù tiền cho xong, đỡ phiền.',
            fx: { ct: -10, tn: -10 },
            r: [
              { w: 'n', t: 'Khoa bù tiền. Một tháng sau, Khoa lại lệch quỹ — lần này 5 triệu đồng.' }
            ],
            tip: 'Lời khuyên "cho xong" dạy nhân viên mới che giấu sai sót. Người quản lí chịu trách nhiệm về văn hoá làm việc của cả nhóm.' },
          { t: 'Trừ lương Khoa ngay và ghi kỷ luật.',
            fx: { kh: -10, tn: -5 },
            r: [
              { w: 'n', t: 'Quỹ được xử lí, nhưng từ đó nhân viên trong nhóm ngại báo khi có sai sót.' }
            ],
            tip: 'Kỷ luật cần đúng quy định và tương xứng. Phạt ngay khi chưa tìm nguyên nhân khiến mọi người giấu lỗi thay vì báo lỗi.' },
          { t: 'Báo lên cấp trên và để họ tự xử lí.',
            fx: { ct: 5, tn: -5 },
            r: [
              { w: 'n', t: 'Cấp trên hỏi lại: "Trưởng nhóm đã kiểm tra gì chưa?" Bạn chưa có câu trả lời.' }
            ],
            tip: 'Báo cáo là đúng quy trình, nhưng trưởng nhóm được kỳ vọng xử lí bước đầu và đưa ra thông tin rõ ràng trước khi chuyển lên trên.' }
        ] }
    ] }
  ],
  endings: [
    { min: 68, title: 'Trưởng phòng giao dịch',
      text: 'Bạn được bổ nhiệm trưởng phòng giao dịch khi chị Hà lên làm giám đốc chi nhánh. Quán cà phê của anh Quân vẫn là nơi cả phòng ghé mỗi sáng thứ Hai.' },
    { min: 52, title: 'Chuyên viên đáng tin cậy',
      text: 'Bạn chưa lên vị trí quản lí lần này, nhưng là người được giao những hồ sơ khó. Chi nhánh hẹn xem xét lại vào kỳ đánh giá sau.' },
    { min: 0, title: 'Vẫn đang tìm nhịp nghề',
      text: 'Nghề ngân hàng với bạn còn nhiều điều chưa quen. Thử chọn lại vài tình huống xem một quyết định khác thay đổi câu chuyện ra sao.' }
  ],
  fit: [
    'Bạn tỉ mỉ, thích mọi thứ khớp và rõ ràng.',
    'Bạn bình tĩnh khi làm việc với tiền bạc và các quy định chặt chẽ.',
    'Bạn thích giúp người khác hiểu và ra quyết định về tài chính của họ.'
  ],
  reality: [
    'Nhiều vị trí có chỉ tiêu kinh doanh (KPI) hằng tháng, hằng quý.',
    'Công việc gắn với rất nhiều quy trình, giấy tờ và kiểm soát nội bộ.',
    'Thăng tiến có thể theo hướng chuyên môn (thẩm định, quản lí rủi ro) hoặc quản lí (trưởng nhóm, trưởng phòng).'
  ],
  admissions: {
    group: 'Kinh doanh và quản lí',
    majors: [
      { name: 'Tài chính – Ngân hàng', code: '7340201' },
      { name: 'Kế toán', code: '7340301' },
      { name: 'Kinh tế', code: '7310101' }
    ],
    combos: [
      { code: 'A00', subjects: 'Toán, Vật lí, Hoá học' },
      { code: 'A01', subjects: 'Toán, Vật lí, Tiếng Anh' },
      { code: 'D01', subjects: 'Toán, Ngữ văn, Tiếng Anh' },
      { code: 'D07', subjects: 'Toán, Hoá học, Tiếng Anh' }
    ],
    schools: [
      { name: 'Học viện Ngân hàng', url: 'https://hvnh.edu.vn' },
      { name: 'Học viện Tài chính', url: 'https://hvtc.edu.vn' },
      { name: 'Đại học Kinh tế Quốc dân', url: 'https://neu.edu.vn' },
      { name: 'Đại học Kinh tế TP. Hồ Chí Minh (UEH)', url: 'https://ueh.edu.vn' },
      { name: 'Trường Đại học Ngân hàng TP. Hồ Chí Minh', url: 'https://hub.edu.vn' }
    ],
    notes: [
      'Nhiều trường khối kinh tế có phương thức xét tuyển kết hợp với chứng chỉ quốc tế (IELTS, SAT…) hoặc bài thi đánh giá năng lực.',
      'Một số trường tính trọng số cao hơn cho môn Toán; xem kỹ cách tính điểm trong đề án của từng trường.'
    ],
    prep: [
      'Học chắc Toán và tiếng Anh — hai môn xuất hiện ở hầu hết tổ hợp.',
      'Tập quản lí chi tiêu cá nhân, tham gia câu lạc bộ kinh tế hoặc các cuộc thi về tài chính cho học sinh.'
    ]
  }
}
];
