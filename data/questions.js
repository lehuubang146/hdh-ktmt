/**
 * Ngân hàng câu hỏi trắc nghiệm chuẩn hóa 100% từ 2 file nguồn:
 * 1. Mini Game_Hệ điều hành.html (10 câu)
 * 2. Mini Game_Kiến trúc máy tính.html (10 câu)
 */
window.QUIZ_DATA = {
  hdh: {
    id: "hdh",
    name: "Hệ Điều Hành",
    badge: "OS",
    description: "Nguyên lý Hệ điều hành, Tiến trình, Luồng, Định thời CPU, Deadlock, Quản lý bộ nhớ",
    topics: [
      { id: "overview", label: "Tổng quan & Lời gọi hệ thống", count: 2 },
      { id: "process", label: "Tiến trình, Luồng & Định thời CPU", count: 4 },
      { id: "deadlock", label: "Bế tắc & Quản lý tài nguyên", count: 2 },
      { id: "memory", label: "Quản lý bộ nhớ & Phân lớp", count: 2 }
    ],
    presets: [
      { id: "quick", title: "Đề nhanh 5 câu", count: 5, minutes: 5, desc: "Kiểm tra phản xạ nhanh 5 câu ngẫu nhiên" },
      { id: "full", title: "Toàn bộ 10 câu", count: 10, minutes: 10, desc: "Kiểm tra toàn diện cả 10 câu hỏi môn Hệ điều hành" }
    ],
    questions: [
      {
        id: 1,
        subject: "hdh",
        topicId: "overview",
        topicLabel: "Tổng quan & Lời gọi hệ thống",
        humor: "Khởi động nhẹ nhàng! Các kỹ sư IT tương lai, hãy nhìn hệ điều hành dưới lăng kính của người thợ máy xem nào.",
        question: "“Hệ điều hành là hệ thống chương trình bao trùm lên máy tính vật lý tạo ra máy logic với những tài nguyên và khả năng mới” là cách nhìn của:",
        options: [
          { key: "A", text: "Người quản lí" },
          { key: "B", text: "Nhà kĩ thuật" },
          { key: "C", text: "Người lập trình hệ thống" },
          { key: "D", text: "Người sử dụng" }
        ],
        answer: "B",
        hint: "Nghĩ đến người trực tiếp làm việc với 'máy vật lý' và nhào nặn ra 'máy logic'.",
        explanation: "Góc nhìn của nhà kỹ thuật luôn tập trung vào việc biến phần cứng vật lý thô cứng thành một cỗ máy logic trừu tượng, có tổ chức và cung cấp các khả năng mới dễ thao tác hơn."
      },
      {
        id: 2,
        subject: "hdh",
        topicId: "overview",
        topicLabel: "Tổng quan & Lời gọi hệ thống",
        humor: "Để xin tài nguyên từ 'sếp' HĐH, ai là người phải rụt rè gửi giấy xin phép (System calls) đây?",
        question: "Lời gọi hệ thống (System calls) là lệnh do Hệ điều hành cung cấp dùng để giao tiếp giữa hệ điều hành và:",
        options: [
          { key: "A", text: "Chương trình ứng dụng" },
          { key: "B", text: "Phần cứng máy tính" },
          { key: "C", text: "Người sử dụng" },
          { key: "D", text: "Tiến trình" }
        ],
        answer: "D",
        hint: "Kẻ nào đang chạy, đang thực thi và cần xin xỏ tài nguyên từ OS?",
        explanation: "System calls cung cấp giao diện (interface) giữa một Tiến trình (Process) đang chạy và hệ điều hành để tiến trình có thể yêu cầu cấp phát tài nguyên hoặc dịch vụ."
      },
      {
        id: 3,
        subject: "hdh",
        topicId: "process",
        topicLabel: "Tiến trình, Luồng & Định thời CPU",
        humor: "Điều phối viên chỉ lên lịch, vậy ai là người trực tiếp 'bốc' CPU trao tay cho tiến trình khác?",
        question: "Hệ điều hành sử dụng các thành phần nào sau đây của nó để chuyển đổi ngữ cảnh và trao CPU cho một tiến trình khác (đối với tiến trình đang thực thi):",
        options: [
          { key: "A", text: "Khối quản lí tài nguyên" },
          { key: "B", text: "Bộ điều phối" },
          { key: "C", text: "Bộ phân phối" },
          { key: "D", text: "Khối quản lí tiến trình" }
        ],
        answer: "C",
        hint: "Chú ý sự khác biệt giữa việc 'lên lịch/chọn' (Schedule) và việc 'hành động thực thi/phân phối' (Dispatch).",
        explanation: "Bộ điều phối (Scheduler) quyết định 'chọn' tiến trình nào, còn Bộ phân phối (Dispatcher) mới là mô-đun thực hiện chuyển đổi ngữ cảnh (context switch) và trực tiếp 'trao' CPU."
      },
      {
        id: 4,
        subject: "hdh",
        topicId: "deadlock",
        topicLabel: "Bế tắc & Quản lý tài nguyên",
        humor: "Trong 4 điều kiện Deadlock, có một thứ thuộc về bản chất vật lý sinh ra đã thế, đố các em bẻ cong được nó!",
        question: "Để ngăn chặn tắc nghẽn chúng ta phải đảm bảo tối thiểu một trong các điều kiện gây ra tắc nghẽn không được xảy ra, trong các điều kiện sau điều kiện nào là khó có khả năng thực hiện được?",
        options: [
          { key: "A", text: "Tồn tại một chu kì trong đồ thị cấp phát tài nguyên" },
          { key: "B", text: "Sự chiếm giữ và yêu cầu thêm tài nguyên không thể chia sẻ" },
          { key: "C", text: "Không thu hồi được tài nguyên từ tiến trình đang giữ chúng" },
          { key: "D", text: "Có sử dụng tài nguyên không thể chia sẻ" }
        ],
        answer: "D",
        hint: "Có những thứ phần cứng sinh ra đã là 'độc quyền', không thể dùng chung cùng lúc được!",
        explanation: "Trong thực tế, luôn tồn tại các tài nguyên bản chất vật lý là KHÔNG thể chia sẻ (như máy in, máy đục lỗ...), nên việc cố gắng loại bỏ điều kiện này là bất khả thi."
      },
      {
        id: 5,
        subject: "hdh",
        topicId: "process",
        topicLabel: "Tiến trình, Luồng & Định thời CPU",
        humor: "Đừng ảo tưởng sức mạnh! Tiến trình có thực sự tự do như các em nghĩ khi sống trong nhà của OS?",
        question: "Câu nào sau đây là không chính xác?\n(A) Tiến trình là một chương trình đang ở trong bộ nhớ\n(B) Các tiến trình có thể liên lạc với nhau không thông qua hệ điều hành\n(C) Tiến trình tự quyết định thời điểm cần dừng hoạt động đang xử lí để phục vụ tiến trình khác",
        options: [
          { key: "A", text: "A" },
          { key: "B", text: "B" },
          { key: "C", text: "C" },
          { key: "D", text: "B và C" }
        ],
        answer: "D",
        hint: "Tiến trình có quyền lực tuyệt đối để tự dừng hay tự liên lạc mà qua mặt OS không?",
        explanation: "Tiến trình phải liên lạc qua OS (IPC), và HĐH mới là người có quyền định đoạt khi nào tiến trình phải dừng (thông qua Ngắt/Điều phối), tiến trình không tự quyết được."
      },
      {
        id: 6,
        subject: "hdh",
        topicId: "memory",
        topicLabel: "Quản lý bộ nhớ & Phân lớp",
        humor: "Thời các cụ RAM chỉ tính bằng KB, bí kíp nào để nhét vừa một chương trình khổng lồ vào bộ nhớ?",
        question: "Chiến lược chia chương trình (Process) thành nhiều phần nhỏ. Hãy cho biết đây là chiến lược nào trong các chiến lược sau đây.",
        options: [
          { key: "A", text: "Overlay" },
          { key: "B", text: "Swapping" },
          { key: "C", text: "Tất cả các đáp án trên đều sai" },
          { key: "D", text: "Tất cả các đáp án trên đều đúng" }
        ],
        answer: "A",
        hint: "Chiến lược này có nghĩa đen là 'phủ lấp', xếp chồng từng phần nhỏ lên nhau trong bộ nhớ.",
        explanation: "Overlay (Phân lớp/Phủ lấp) là kĩ thuật chia chương trình thành nhiều phần độc lập, nạp phần đang cần vào bộ nhớ. Còn Swapping là tráo đổi nguyên cả tiến trình."
      },
      {
        id: 7,
        subject: "hdh",
        topicId: "deadlock",
        topicLabel: "Bế tắc & Quản lý tài nguyên",
        humor: "Thuật toán của Dijkstra! Nhà băng thì luôn sợ cho vay xong không đòi được, vậy họ phải làm gì?",
        question: "Giải thuật “Người quản lý nhà băng” thuộc lớp giải thuật chống bế tắc nào sau đây?",
        options: [
          { key: "A", text: "Phòng ngừa." },
          { key: "B", text: "Nhận biết và khắc phục." },
          { key: "C", text: "Phòng tránh." },
          { key: "D", text: "Cả A, B, C đều sai." }
        ],
        answer: "C",
        hint: "Trạng thái an toàn (Safe state) liên quan đến việc 'tránh né' rủi ro trước khi nó thực sự xảy ra.",
        explanation: "Thuật toán Banker mô phỏng việc kiểm tra 'trạng thái an toàn' trước khi quyết định cấp tài nguyên nhằm mục đích 'Phòng tránh' (Avoidance) bế tắc xảy ra."
      },
      {
        id: 8,
        subject: "hdh",
        topicId: "process",
        topicLabel: "Tiến trình, Luồng & Định thời CPU",
        humor: "Anh em chung một nhà (Tiến trình) thì xài chung những tài sản gì? Chọn cho khéo nhé!",
        question: "Cho biết các thông tin nào sẽ được chia sẻ giữa các luồng trong một tiến trình.",
        options: [
          { key: "A", text: "Các biến toàn cục" },
          { key: "B", text: "Các tiến trình con" },
          { key: "C", text: "Các tài nguyên sử dụng như tập tin" },
          { key: "D", text: "Tất cả các đáp án trên đều đúng" }
        ],
        answer: "D",
        hint: "Luồng rất nhẹ, nó chỉ giữ lại thanh ghi và stack riêng thôi, còn lại đồ của Process cha là share tất!",
        explanation: "Các luồng (threads) trong cùng một tiến trình chia sẻ chung không gian địa chỉ, biến toàn cục, các tiến trình con và các tài nguyên (như file descriptors) của tiến trình cha đó."
      },
      {
        id: 9,
        subject: "hdh",
        topicId: "process",
        topicLabel: "Tiến trình, Luồng & Định thời CPU",
        humor: "Tránh tình trạng 'kẻ ăn không hết, người lần chẳng ra' CPU, module nào đứng ra cầm cân nảy mực?",
        question: "Để các tiến trình chia sẻ CPU một cách công bằng, không có tiến trình nào phải chờ đợi vô hạn để được cấp CPU, hệ điều hành dùng thành phần nào để giải quyết vấn đề này?",
        options: [
          { key: "A", text: "Bộ phân phối" },
          { key: "B", text: "Bộ điều phối" },
          { key: "C", text: "Khối quản lí tài nguyên" },
          { key: "D", text: "Khối quản lí tiến trình" }
        ],
        answer: "B",
        hint: "Đứa nào chịu trách nhiệm 'sắp xếp lịch trình' (Schedule) cho các tiến trình?",
        explanation: "Bộ điều phối (Scheduler) sử dụng các thuật toán định thời (như Round Robin) để quyết định tiến trình nào được chạy tiếp theo, đảm bảo tính công bằng theo thời gian."
      },
      {
        id: 10,
        subject: "hdh",
        topicId: "memory",
        topicLabel: "Quản lý bộ nhớ & Phân lớp",
        humor: "Trạm cuối cùng! Lấy nháp ra tính nhanh thuật toán FCFS 'ngây thơ' nhất quả đất nào. Ai đến trước phục vụ trước!",
        question: "Dùng giải thuật FCFS (First Come First Served), cho 3 tiến trình vào hàng đợi theo thứ tự: P1, P2, P3. Thời gian thực hiện từng tiến trình tương ứng là: P1 = 24, P2 = 3, P3 = 3. Hãy tính thời gian chờ trung bình của cả 3 tiến trình trên và chọn đáp án đúng nhất thể hiện kết quả này.",
        options: [
          { key: "A", text: "16" },
          { key: "B", text: "17" },
          { key: "C", text: "18" },
          { key: "D", text: "19" }
        ],
        answer: "B",
        hint: "Công thức: Tgian chờ = Thời điểm bắt đầu chạy - Thời điểm vào hệ thống. Cứ cộng dồn rồi chia 3.",
        explanation: "FCFS chạy theo thứ tự. P1 vào trước, chờ 0. P2 chờ P1 chạy xong là 24. P3 chờ P1+P2 chạy xong là (24+3)=27. T.gian chờ trung bình = (0 + 24 + 27) / 3 = 17."
      }
    ]
  },
  ktmt: {
    id: "ktmt",
    name: "Kiến Trúc Máy Tính",
    badge: "KTMT",
    description: "Bộ nhớ Cache, Định luật Moore, Số bù 2, Hệ thống Bus, Phân tầng nhớ, Chu kỳ lệnh",
    topics: [
      { id: "intro", label: "Tổng quan & Định luật Moore", count: 2 },
      { id: "alu", label: "Biểu diễn số & Phép tính ALU", count: 2 },
      { id: "bus-cycle", label: "Hệ thống Bus & Chu kỳ lệnh", count: 2 },
      { id: "memory-hierarchy", label: "Phân tầng bộ nhớ, Cache & RAM", count: 4 }
    ],
    presets: [
      { id: "quick", title: "Đề nhanh 5 câu", count: 5, minutes: 5, desc: "Kiểm tra phản xạ nhanh 5 câu ngẫu nhiên" },
      { id: "full", title: "Toàn bộ 10 câu", count: 10, minutes: 10, desc: "Kiểm tra toàn diện cả 10 câu hỏi môn Kiến trúc máy tính" }
    ],
    questions: [
      {
        id: 1,
        subject: "ktmt",
        topicId: "memory-hierarchy",
        topicLabel: "Phân tầng bộ nhớ, Cache & RAM",
        humor: "Thầy dặn: Đừng bao giờ bắt CPU phải tự mình cuốc bộ xuống tận RAM để lấy từng quả trứng. Muốn tốc độ bàn thờ thì phải có Cache!",
        question: "Đối với bộ nhớ cache, phát biểu nào sau đây là đúng:",
        options: [
          { key: "A", text: "Khi cần, CPU nhận dữ liệu trực tiếp từ bộ nhớ chính" },
          { key: "B", text: "Bộ nhớ ngoài nhận cả khối dữ liệu từ cache" },
          { key: "C", text: "Truyền dữ liệu giữa CPU và cache theo đơn vị từ nhớ" },
          { key: "D", text: "Truyền dữ liệu giữa CPU và cache theo đơn vị khối nhớ" }
        ],
        answer: "C",
        hint: "Gợi ý: Giữa CPU và Cache trao đổi theo đơn vị cực nhỏ (Word / Từ nhớ). Còn giữa Cache và Bộ nhớ chính mới nạp theo Khối (Block/Line)!",
        explanation: "Truyền dữ liệu giữa CPU và Cache diễn ra theo đơn vị từ nhớ (Word) để nạp trực tiếp vào các thanh ghi; trong khi việc truyền giữa Cache và RAM diễn ra theo đơn vị khối nhớ (Block/Line)."
      },
      {
        id: 2,
        subject: "ktmt",
        topicId: "intro",
        topicLabel: "Tổng quan & Định luật Moore",
        humor: "Định luật huyền thoại mà dân phần cứng phải đốt nhang mỗi tối: Cứ ngủ một giấc thức dậy là thấy chip nhiều bóng bán dẫn hơn!",
        question: "Theo Định luật Moore, số lượng transistor trên mỗi chip silicon sẽ tăng gấp đôi sau mỗi:",
        options: [
          { key: "A", text: "24 tháng" },
          { key: "B", text: "20 tháng" },
          { key: "C", text: "12 tháng" },
          { key: "D", text: "16 tháng" }
        ],
        answer: "A",
        hint: "Gợi ý: Định luật Moore bản chuẩn do Gordon Moore điều chỉnh dự báo chu kỳ khoảng 2 năm (24 tháng).",
        explanation: "Theo phát biểu kinh điển của Gordon Moore (đồng sáng lập Intel), số lượng transistor tích hợp trên chip bán dẫn tăng gấp đôi xấp xỉ sau mỗi 24 tháng (2 năm)."
      },
      {
        id: 3,
        subject: "ktmt",
        topicId: "alu",
        topicLabel: "Biểu diễn số & Phép tính ALU",
        humor: "Muốn làm số âm trong kiến trúc ALU máy tính mà không biết Bù 2 (Two's Complement) thì chỉ có nước quay về thời đếm ngón tay!",
        question: "Hãy tìm số bù 2 của số nguyên 5(10) ở là kết quả nào dưới đây:",
        options: [
          { key: "A", text: "11011011" },
          { key: "B", text: "11111001" },
          { key: "C", text: "11101011" },
          { key: "D", text: "11111011" }
        ],
        answer: "D",
        hint: "Gợi ý: 5 = 00000101. Đảo tất cả các bit (Bù 1) thành 11111010, sau đó cộng thêm 1!",
        explanation: "5 biểu diễn 8-bit là 00000101. Đảo bit (bù 1) thu được 11111010. Cộng 1 được số bù 2 biểu diễn -5: 11111011."
      },
      {
        id: 4,
        subject: "ktmt",
        topicId: "alu",
        topicLabel: "Biểu diễn số & Phép tính ALU",
        humor: "Bộ cộng toàn phần (Full Adder) bắt đầu khởi động! Nhớ quy tắc: 1 + 1 = 0 nhớ 1, đừng để tràn thanh ghi (Overflow) nhé!",
        question: "Thực hiện phép cộng 2 số nhị phân sau 1000111(2) + 11110(2) = ? Kết quả là:",
        options: [
          { key: "A", text: "1101101" },
          { key: "B", text: "1100101" },
          { key: "C", text: "1100100" },
          { key: "D", text: "1100111" }
        ],
        answer: "B",
        hint: "Gợi ý: 1000111(2) = 71(10); 11110(2) = 30(10). Tổng = 101(10) = 64 + 32 + 4 + 1 = 1100101(2).",
        explanation: "Cộng nhị phân từng cột kèm bit nhớ: 1000111(2) (71) + 0011110(2) (30) = 1100101(2) (101)."
      },
      {
        id: 5,
        subject: "ktmt",
        topicId: "bus-cycle",
        topicLabel: "Hệ thống Bus & Chu kỳ lệnh",
        humor: "Bus trong máy tính không chạy bằng xăng và cũng không chở sinh viên đi học, nó là đường cao tốc gom dữ liệu!",
        question: "Chức năng của hệ thống Bus trong máy tính là gì?",
        options: [
          { key: "A", text: "Mở rộng chức năng giao tiếp của máy tính" },
          { key: "B", text: "Liên kết các thành phần trong máy tính" },
          { key: "C", text: "Điều khiển các thiết bị ngoại vi" },
          { key: "D", text: "Biến đổi dạng tín hiệu trong máy tính" }
        ],
        answer: "B",
        hint: "Gợi ý: Bus hệ thống (System Bus) gồm Data Bus, Address Bus và Control Bus dùng làm xương sống liên kết các khối CPU, RAM, I/O.",
        explanation: "Hệ thống Bus là tập hợp các đường dây vật lý liên kết và truyền dẫn tín hiệu giữa các khối chức năng chính (CPU, Bộ nhớ, I/O)."
      },
      {
        id: 6,
        subject: "ktmt",
        topicId: "memory-hierarchy",
        topicLabel: "Phân tầng bộ nhớ, Cache & RAM",
        humor: "Kim tự tháp phân tầng bộ nhớ (Memory Hierarchy): Càng ở đỉnh gần CPU thì càng phi mã và đắt đỏ, nhưng dung lượng thì hạt tiêu!",
        question: "Xét sơ đồ phân cấp hệ thống nhớ, phát biểu nào sau đây là đúng:",
        options: [
          { key: "A", text: "Từ bộ nhớ trong đến bộ nhớ cache, tần suất truy nhập giảm dần" },
          { key: "B", text: "Từ bộ nhớ ngoài đến thanh ghi, dung lượng giảm dần" },
          { key: "C", text: "Từ thanh ghi đến bộ xử lý, tốc độ tăng dần" },
          { key: "D", text: "Từ bộ nhớ cache đến bộ nhớ ngoài, tốc độ nhanh dần" }
        ],
        answer: "B",
        hint: "Gợi ý: Đi từ đáy lên đỉnh: Ổ đĩa/Bộ nhớ ngoài -> Bộ nhớ chính RAM -> Cache -> Registers (Thanh ghi) thì dung lượng thu hẹp dần.",
        explanation: "Theo nguyên lý phân tầng: Bộ nhớ ngoài có dung lượng lớn nhất, giảm dần qua RAM, Cache và thanh ghi (nhưng tốc độ và chi phí trên bit tăng dần)."
      },
      {
        id: 7,
        subject: "ktmt",
        topicId: "memory-hierarchy",
        topicLabel: "Phân tầng bộ nhớ, Cache & RAM",
        humor: "RAM - Nơi lưu trữ giấc mơ của máy tính, nhưng chỉ cần ai đó vấp dây nguồn một phát là bay màu toàn bộ!",
        question: "Đối với bộ nhớ RAM, phát biểu nào sau đây là đúng:",
        options: [
          { key: "A", text: "RAM là viết tắt của: Read Access Memory" },
          { key: "B", text: "Là loại bộ nhớ không khả biến" },
          { key: "C", text: "SRAM được chế tạo từ các tụ điện" },
          { key: "D", text: "Là nơi lưu giữ thông tin mà máy tính đang xử lý" }
        ],
        answer: "D",
        hint: "Gợi ý: RAM (Random Access Memory) là bộ nhớ khả biến (mất điện mất dữ liệu) dùng lưu trữ chương trình/dữ liệu CPU đang thực thi.",
        explanation: "RAM là bộ nhớ truy xuất ngẫu nhiên khả biến, dùng để nạp các mã lệnh và dữ liệu của các tiến trình mà máy tính đang trực tiếp xử lý."
      },
      {
        id: 8,
        subject: "ktmt",
        topicId: "bus-cycle",
        topicLabel: "Hệ thống Bus & Chu kỳ lệnh",
        humor: "Vòng đời thực thi lệnh (Instruction Cycle): Đi ăn tiệm thì phải gọi món -> nấu món -> bưng món, CPU cũng có trình tự y hệt!",
        question: "Xét các công đoạn của bộ xử lý (CPU), thứ tự nào là đúng:",
        options: [
          { key: "A", text: "Giải mã lệnh -> Nhận dữ liệu -> Xử lý dữ liệu -> Ghi dữ liệu -> Nhận lệnh" },
          { key: "B", text: "Nhận lệnh -> Giải mã lệnh -> Nhận dữ liệu -> Xử lý dữ liệu -> Ghi dữ liệu" },
          { key: "C", text: "Nhận lệnh -> Nhận dữ liệu -> Giải mã lệnh -> Xử lý dữ liệu -> Ghi dữ liệu" },
          { key: "D", text: "Nhận dữ liệu -> Xử lý dữ liệu -> Nhận lệnh -> Giải mã lệnh -> Ghi dữ liệu" }
        ],
        answer: "B",
        hint: "Gợi ý: Fetch Instruction (IF) -> Decode (ID) -> Operand Fetch -> Execute (EX) -> Write Back (WB).",
        explanation: "Quy trình chu kỳ lệnh chuẩn: Nhận lệnh (Fetch) -> Giải mã lệnh (Decode) -> Nhận toán hạng/dữ liệu -> Xử lý tính toán (Execute) -> Ghi kết quả (Write-back)."
      },
      {
        id: 9,
        subject: "ktmt",
        topicId: "memory-hierarchy",
        topicLabel: "Phân tầng bộ nhớ, Cache & RAM",
        humor: "Muốn đường rộng gấp đôi để dữ liệu chạy song song không nghẽn thì phải cắm đúng khe màu nhé các dân chơi PC!",
        question: "Công nghệ Dual Channel được ứng dụng cho thiết bị nào sau đây?",
        options: [
          { key: "A", text: "CPU" },
          { key: "B", text: "Mainboard" },
          { key: "C", text: "RAM" },
          { key: "D", text: "HDD" }
        ],
        answer: "C",
        hint: "Gợi ý: Kênh đôi mở rộng độ rộng bus truyền dữ liệu từ 64-bit lên 128-bit cho các thanh nhớ truy xuất đồng thời.",
        explanation: "Dual Channel là công nghệ kiến trúc kênh đôi của bộ nhớ RAM, cho phép tăng gấp đôi băng thông truyền dữ liệu giữa RAM và Memory Controller."
      },
      {
        id: 10,
        subject: "ktmt",
        topicId: "intro",
        topicLabel: "Tổng quan & Định luật Moore",
        humor: "Architecture vạch ra bản vẽ biệt thự, còn Organization quyết định chọn xi măng nào và lắp ráp đường ống nước ra sao!",
        question: "Tổ chức máy tính (Computer Organization) là:",
        options: [
          { key: "A", text: "Nghiên cứu thiết kế máy tính ở mức cao, chẳng hạn như hệ thống nhớ, cấu trúc Bus, thiết kế bên trong CPU" },
          { key: "B", text: "Nghiên cứu thiết kế logic chi tiết" },
          { key: "C", text: "Công nghệ đóng gói của máy tính" },
          { key: "D", text: "Cả B và C" }
        ],
        answer: "C",
        hint: "Gợi ý: Theo barem đáp án chuẩn của bộ môn, Tổ chức máy tính (Organization) nhấn mạnh sâu vào yếu tố công nghệ đóng gói phần cứng.",
        explanation: "Trong chương trình học và theo đáp án chuẩn môn học, định nghĩa Tổ chức máy tính (Computer Organization) đặc biệt bao quát về Công nghệ đóng gói của máy tính (Đáp án C)."
      }
    ]
  }
};
