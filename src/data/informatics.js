(()=>{
const lessons=[],questions=[]
function ict(n,title,intro,core,method,example,trap,advanced,formula){
lessons.push({id:'b'+n,chapter:n<6?'Máy tính và xã hội tri thức':n<9?'Tổ chức, tìm kiếm và trao đổi thông tin':n===9?'Đạo đức và văn hóa số':n<16?'Quản lí dữ liệu và cơ sở dữ liệu':'Hướng nghiệp với Tin học',title:'Bài '+n+' · '+title,intro,core,method,example,trap,advanced,formula,lab:n<10?'hardware':'sql'})
}
ict(1,'Hệ điều hành','Hai ứng dụng cùng cần CPU. Ai quyết định ứng dụng nào chạy trước?',
'Hệ điều hành quản lí bộ xử lí, bộ nhớ, tệp, thiết bị và tài khoản. Nó cung cấp giao diện cho người dùng và dịch vụ chung để ứng dụng gọi. Trên máy tính có Windows, Linux, macOS. Điện thoại thường dùng Android hoặc iOS.',
'Khi phân loại phần mềm, hỏi nó quản lí tài nguyên chung hay giải quyết công việc cụ thể của người dùng.',
'Khi lưu bài, trình soạn thảo tạo nội dung. Hệ điều hành kiểm tra quyền ghi rồi chuyển dữ liệu đến thiết bị qua trình điều khiển.',
'Giao diện đồ họa chỉ là một cách tương tác. Máy chủ vẫn có thể chạy bằng dòng lệnh.',
'Đa nhiệm trên một lõi có thể dựa vào việc luân phiên cấp thời gian CPU, tạo cảm giác chạy đồng thời.',
'Hệ điều hành kết nối ứng dụng với tài nguyên phần cứng.')
ict(2,'Thực hành quản lí tệp và ứng dụng','Làm sao chỉnh một bản nháp mà vẫn giữ bản gốc?',
'Thư mục tổ chức tệp thành cây. Đường dẫn xác định vị trí. Sao chép tạo bản riêng, di chuyển thay đổi vị trí. Trình quản lí tác vụ hiển thị tiến trình và mức sử dụng tài nguyên.',
'Xem phần mở rộng, kích thước và đường dẫn. Sao chép tệp sang thư mục nháp, đặt tên có phiên bản, mở thử rồi mới sửa.',
'Bản gốc nằm ở Lop11/De.pdf. Sao chép sang OnTap/De.pdf rồi đổi tên bản sao thành De-v2.pdf. Kiểm tra cả hai thư mục.',
'Đổi đuôi .txt thành .pdf chỉ sửa tên. Cần xuất đúng định dạng.',
'Đường tắt chỉ trỏ đến tệp. Di chuyển tệp gốc có thể khiến đường tắt mất tác dụng.',
'Sao chép giữ bản gốc. Di chuyển đổi vị trí.')
ict(3,'Phần mềm nguồn mở và ứng dụng web','Có thể xem mã nguồn một chương trình thì có được bán bản đã sửa không?',
'Quyền sử dụng, sửa và phân phối do giấy phép quy định. Phần mềm nguồn mở trao các quyền này theo điều kiện cụ thể. Ứng dụng web chạy qua trình duyệt, một phần xử lí có thể nằm trên máy chủ.',
'Tách ba câu hỏi về chi phí, quyền theo giấy phép và nơi chương trình chạy.',
'LibreOffice có thể cài cục bộ. Một trình soạn thảo web hỗ trợ cộng tác từ nhiều máy, song cần xem chính sách lưu dữ liệu và chế độ ngoại tuyến.',
'Miễn phí chưa chứng minh được quyền sửa mã.',
'Khi phân phối phần mềm, giấy phép có thể yêu cầu giữ thông báo tác giả hoặc công bố mã nguồn tương ứng.',
'Giấy phép quyết định quyền. Cách triển khai quyết định nơi xử lí.')
ict(4,'Bên trong máy tính','Vì sao rút điện làm mất nội dung chưa lưu nhưng tệp đã lưu thường vẫn còn?',
'CPU thực hiện lệnh. RAM giữ dữ liệu làm việc và mất nội dung khi mất điện. SSD/HDD lưu dài hạn. Bo mạch chủ nối các bộ phận. Ở mức bit, AND chỉ cho 1 khi cả hai đầu vào là 1, OR khi ít nhất một đầu vào là 1, NOT đảo bit, XOR khi hai bit khác nhau.',
'Đọc đúng đơn vị. 1 byte = 8 bit. Tách dung lượng lưu trữ khỏi tốc độ xử lí và băng thông truyền.',
'Tải 60 MB qua đường truyền 24 Mb/s. Cần truyền 60 × 8 = 480 Mb nên thời gian lí tưởng là 480/24 = 20 giây.',
'GHz cho biết số chu kì mỗi giây, chưa đủ so sánh tốc độ chạy ứng dụng giữa hai kiến trúc.',
'Cộng hai bit 1 + 1 được 10₂. Bit tổng do XOR tính, bit nhớ do AND tính.',
'CPU xử lí → RAM giữ tạm → SSD lưu lâu dài.')
ict(5,'Kết nối thiết bị số','Vừa cắm máy chiếu nhưng màn hình vẫn trống. Tín hiệu đi qua những đâu?',
'Thiết bị vào đưa dữ liệu tới máy tính, thiết bị ra nhận kết quả. Kết nối có dây cần cổng và chuẩn tương thích. Kết nối Bluetooth cần ghép đôi đúng thiết bị.',
'Kiểm tra nguồn, cổng, cáp và đầu vào đã chọn. Tiếp theo kiểm tra chế độ chiếu, độ phân giải và trình điều khiển.',
'Muốn cả lớp xem đúng trang trên laptop, chọn HDMI phù hợp trên máy chiếu rồi dùng chế độ nhân đôi màn hình.',
'USB-C mô tả đầu nối. Khả năng xuất hình còn tùy máy, cổng và cáp.',
'Kích thước một ảnh thô RGB 8 bit mỗi kênh bằng số điểm ảnh × 3 byte, chưa xét phần thông tin phụ.',
'Kết nối cần phù hợp cả phần cứng lẫn cấu hình.')
ict(6,'Lưu trữ và chia sẻ trực tuyến','Nhóm cần sửa báo cáo, cả lớp chỉ cần đọc. Một liên kết có đủ không?',
'Dịch vụ đám mây lưu dữ liệu trên máy chủ và cho phép truy cập qua mạng. Chủ tệp có thể cấp quyền xem, nhận xét hoặc chỉnh sửa tùy nền tảng.',
'Xác định người nhận, chọn quyền tối thiểu cần thiết, kiểm tra phạm vi liên kết và thu hồi khi kết thúc.',
'Cấp quyền sửa cho ba thành viên, mời giáo viên nhận xét và chia sẻ bản chỉ xem cho lớp.',
'Bản đồng bộ có thể bị xóa theo bản gốc. Cần bản sao độc lập để khôi phục.',
'Lịch sử phiên bản có thể phục hồi một lần sửa nhầm trong thời hạn dịch vụ lưu.',
'Đúng người → đúng quyền → kiểm tra lại.')
ict(7,'Tìm kiếm và đánh giá thông tin','Kết quả đầu trang có phải nguồn đáng tin nhất?',
'Công cụ tìm kiếm tra chỉ mục rồi xếp hạng theo nhiều tín hiệu. Cụm trong ngoặc kép giúp tìm khớp cụm từ. site: giới hạn miền, filetype: chọn loại tệp trên công cụ hỗ trợ.',
'Tách từ khóa chính, thêm giới hạn phù hợp rồi kiểm tra tác giả, ngày cập nhật, bằng chứng và nguồn độc lập.',
'Tìm "lịch thi" site:edu.vn filetype:pdf rồi đối chiếu tên trường, năm học và thông báo mới nhất.',
'Trích đoạn kết quả có thể thiếu điều kiện quan trọng. Hãy đọc văn bản gốc.',
'Khi quá ít kết quả, bỏ từng giới hạn và thử từ đồng nghĩa để biết bộ lọc nào làm mất tài liệu.',
'Xếp hạng tìm kiếm không chứng thực nội dung.')
ict(8,'Thư điện tử và mạng xã hội','Gửi thông báo cho nhiều người mà vẫn giữ riêng địa chỉ của từng người bằng cách nào?',
'To dành cho người nhận chính, Cc gửi bản sao công khai, Bcc ẩn địa chỉ người nhận Bcc với các người nhận khác. Bộ lọc tự phân loại thư theo tiêu chí. Mạng xã hội cho phép chọn người xem bài.',
'Viết tiêu đề có mục đích, nêu việc cần làm, hạn trả lời, kiểm tra tệp và người nhận trước khi gửi.',
'Thông báo tới nhiều gia đình có thể đặt địa chỉ ban tổ chức ở To và các gia đình ở Bcc. Mỗi gia đình chỉ thấy địa chỉ công khai và địa chỉ của mình.',
'Trả lời tất cả có thể làm lộ nội dung riêng.',
'Nhãn cho phép một thư thuộc nhiều nhóm mà không phải nhân bản nội dung.',
'To và Cc hiển thị công khai với người nhận. Bcc giữ kín danh sách Bcc.')
ict(9,'Giao tiếp an toàn và tôn trọng','Một tài khoản quen nhắn xin mã xác nhận gấp. Làm sao biết ai đang nhắn?',
'Tên và ảnh đại diện có thể bị giả mạo. Mã xác nhận là bí mật. Cần tôn trọng quyền riêng tư, xin phép trước khi chia sẻ hình ảnh và ứng xử có trách nhiệm.',
'Tạm dừng, xác minh qua kênh đã biết, không gửi mã. Khi bị quấy rối, giữ bằng chứng riêng, chặn, báo cáo và tìm người lớn đáng tin hỗ trợ.',
'Nhận tin nhắn xin mã từ người tự xưng là bạn học, hãy gọi số đã lưu từ trước. Nếu bạn không gửi tin, cảnh báo bạn qua kênh đó.',
'Chuyển tiếp nguyên ảnh chụp để cảnh báo có thể làm lộ dữ liệu cá nhân.',
'Trước khi đăng thông tin về người khác, kiểm tra sự đồng ý, phạm vi người xem và khả năng ảnh bị sao chép.',
'Dừng lại → xác minh độc lập → bảo vệ thông tin.')
ict(10,'Lưu trữ dữ liệu phục vụ quản lí','Thư viện muốn biết ai đang giữ một cuốn sách. Chỉ có danh sách tên sách thì thiếu gì?',
'Quản lí cần thu thập, cập nhật và khai thác dữ liệu. Cập nhật gồm thêm, sửa, xóa. Khai thác gồm tìm kiếm, sắp xếp, thống kê và lập báo cáo.',
'Xuất phát từ câu hỏi cần trả lời. Xác định đối tượng, mã nhận diện, thuộc tính và sự kiện có thời gian.',
'Ghi mã bản sách, mã bạn đọc, ngày mượn và ngày trả thực tế. Lọc bản sách cần tìm với ngày trả còn trống để xác định lượt mượn đang mở.',
'Chỉ lưu tổng lượt mượn sẽ mất thông tin từng lần.',
'Quét mã vạch giảm việc gõ lại mã, nhưng hệ thống vẫn cần kiểm tra trạng thái bản sách.',
'Xác định yêu cầu quản lí trước khi chọn trường dữ liệu.')
ict(11,'Cơ sở dữ liệu','Khi một lớp đổi tên, vì sao chỉ nên cần sửa ở một chỗ?',
'Cơ sở dữ liệu (CSDL) là tập hợp dữ liệu liên quan, được tổ chức để lưu trữ, cập nhật và khai thác. Giảm dư thừa giúp tránh các bản sao mâu thuẫn. Toàn vẹn đòi hỏi dữ liệu thỏa ràng buộc. Độc lập dữ liệu giúp giảm ảnh hưởng của thay đổi cách lưu đến ứng dụng.',
'Tìm thông tin bị lặp, xác định nơi quản lí chính, liên kết bằng mã và đặt quy tắc hợp lệ.',
'Lưu tên lớp trong Lop. HocSinh chỉ giữ maLop. Đổi tenLop ở một hàng là đủ để các truy vấn nối lấy tên mới.',
'Một giá trị hợp lệ về miền vẫn có thể sai thực tế. Điểm 8 có thể nhập nhầm thành 9.',
'Hai bản ghi trùng tên chưa chắc trùng người. Không loại bản ghi chỉ vì giống một thuộc tính.',
'Giảm dư thừa, duy trì nhất quán và toàn vẹn.')
ict(12,'Hệ quản trị CSDL và hệ CSDL','Bấm tra cứu trên ứng dụng, thành phần nào đọc dữ liệu?',
'Hệ quản trị CSDL là phần mềm định nghĩa cấu trúc, truy xuất, cập nhật và kiểm soát dữ liệu. Hệ CSDL gồm CSDL, hệ quản trị và các ứng dụng khai thác. CSDL tập trung được quản lí ở một nơi. CSDL phân tán đặt dữ liệu tại nhiều địa điểm có liên kết logic.',
'Phân biệt dữ liệu được lưu, phần mềm tổ chức dữ liệu và giao diện nghiệp vụ.',
'Danh sách học sinh là dữ liệu. PostgreSQL là hệ quản trị. Cổng xem điểm là ứng dụng gửi truy vấn và trình bày kết quả.',
'Nhiều máy khách cùng truy cập một máy chủ chưa đủ kết luận CSDL phân tán.',
'Giao dịch có thể gộp việc ghi phiếu mượn và đổi trạng thái sách để cả hai cùng thành công hoặc cùng được hoàn tác.',
'Dữ liệu + hệ quản trị + ứng dụng khai thác.')
ict(13,'Cơ sở dữ liệu quan hệ','Hai bạn cùng họ tên vẫn cần hai hồ sơ khác nhau.',
'Trong bảng, hàng là bản ghi, cột là trường có miền giá trị. Khóa chính gồm một hoặc nhiều trường định danh duy nhất, không rỗng. Khóa ngoài tham chiếu khóa chính hoặc khóa duy nhất của bảng đích, giúp duy trì toàn vẹn tham chiếu.',
'Chọn mã ổn định, xác định phía một và phía nhiều, đặt khóa ngoài ở phía nhiều rồi nối bằng điều kiện bằng nhau.',
'Lop(maLop, tenLop) có khóa chính maLop. HocSinh(maHS, hoTen, maLop, diem) có khóa chính maHS. Nhiều học sinh có thể cùng maLop. Mỗi maLop khác NULL ở bảng này phải có trong Lop khi ràng buộc được thực thi.',
'Khóa ngoài được phép lặp. Khóa chính ghép yêu cầu cả bộ giá trị duy nhất.',
'Quan hệ nhiều–nhiều giữa học sinh và câu lạc bộ có thể dùng bảng ThanhVien(maHS, maCLB) với khóa chính ghép nếu mỗi cặp chỉ ghi một lần.',
'Khóa chính nhận diện hàng. Khóa ngoài liên kết bảng.')
ict(14,'SQL · Truy vấn và cập nhật','Cần tìm tên các bạn đạt từ 8 điểm, theo điểm giảm dần. Ta mô tả kết quả mong muốn bằng SQL.',
'CREATE TABLE định nghĩa bảng. SELECT chọn cột, FROM chỉ bảng, JOIN ... ON nối các hàng phù hợp, WHERE lọc hàng, ORDER BY sắp xếp. INSERT thêm, UPDATE sửa, DELETE xóa dữ liệu. COUNT(*) đếm số hàng trong kết quả.',
'Viết FROM và điều kiện nối trên giấy trước. Xác định WHERE, chọn cột, cuối cùng chọn ASC tăng hoặc DESC giảm. Trước khi sửa dữ liệu mẫu, dùng SELECT với cùng điều kiện để kiểm tra.',
"SELECT hoTen, diem FROM HocSinh WHERE diem >= 8 ORDER BY diem DESC;\nCột diem được dùng cả khi lọc và khi sắp xếp. Để xem tên lớp, dùng truy vấn sau.\nSELECT HocSinh.hoTen, Lop.tenLop FROM HocSinh INNER JOIN Lop ON HocSinh.maLop = Lop.maLop;\nVí dụ cập nhật minh họa với mã số 3 trên dữ liệu giả định.\nUPDATE HocSinh SET diem = 9 WHERE maHS = 3;",
'Thiếu WHERE trong UPDATE có thể sửa toàn bộ bảng. Chuỗi kí tự thường đặt trong nháy đơn.',
'INNER JOIN loại hàng không có đối tác. Nếu một hàng bên trái có nhiều hàng khớp bên phải, kết quả có thể nhiều dòng hơn số hàng bên trái.',
'SELECT cột FROM bảng WHERE điều_kiện ORDER BY cột DESC;')
ict(15,'Bảo mật và an toàn hệ CSDL','Nếu ai cũng đọc được bảng điểm nhưng không ai sửa được, hệ thống đã an toàn chưa?',
'Cần bảo mật thông tin, bảo toàn dữ liệu và duy trì khả năng phục vụ. Xác thực xác định người dùng. Phân quyền giới hạn thao tác. Nhật kí hỗ trợ kiểm tra hoạt động. Sao lưu phục vụ phục hồi.',
'Lập bảng vai trò, phạm vi bản ghi và thao tác cần thiết. Kiểm tra định kì quyền đã cấp và khả năng phục hồi.',
'Học sinh xem điểm của mình. Giáo viên được cập nhật môn và lớp phụ trách. Nhật kí lưu ai đã sửa, lúc nào và bản ghi nào.',
'Sao lưu không ngăn việc xem trái phép. Phân quyền cũng không thay thế sao lưu.',
'Thử khôi phục trên môi trường tách biệt và đối chiếu dữ liệu để kiểm tra bản sao có dùng được.',
'Đúng danh tính, đủ quyền, có thể phục hồi.')
ict(16,'Công việc quản trị cơ sở dữ liệu','Đợt công bố điểm làm hệ thống chậm. Ai theo dõi và xử lí?',
'Quản trị viên CSDL (DBA) phụ trách cài đặt, cấu hình, phân quyền, theo dõi hiệu năng, sao lưu và phục hồi. Nghề này cần SQL, hiểu hệ thống, giao tiếp rõ và tôn trọng dữ liệu riêng tư.',
'Gắn từng sự cố với mục tiêu cần bảo đảm, bằng chứng cần xem và bước kiểm tra sau xử lí.',
'Khi truy vấn báo cáo chậm, DBA đo thời gian, xem kế hoạch thực thi, thử thay đổi trên bản thử rồi đối chiếu cả kết quả lẫn tốc độ.',
'Nhập dữ liệu nghiệp vụ hằng ngày và quản trị hạ tầng là hai trách nhiệm khác nhau.',
'Chỉ mục có thể tăng tốc tìm kiếm nhưng cần thêm dung lượng và chi phí cập nhật.',
'DBA duy trì độ tin cậy, hiệu năng và quyền truy cập.')
const pre=`#include <bits/stdc++.h>
#define ll long long
#define pb push_back
#define pf push_front
#define fi first
#define se second
#define pii pair<int,int>
#define pll pair<ll,ll>
#define pli pair<ll,int>
#define pil pair<int,ll>
#define vi vector<int>
#define vl vector<ll>
#define vpii vector<pii>
#define vpli vector<pli>
#define vpil vector<pil>
#define vpll vector<pll>
#define all(x) x.begin(),x.end()
using namespace std;
const ll INF=4000000000000000000LL;
`
const main=`int main(){
    ios_base::sync_with_stdio(false);
    cin.tie(0);
`
const path=`    if(d[t]==INF){cout<<"NO";return 0;}
    vi a;
    for(int u=t;u;u=p[u]) a.pb(u);
    reverse(all(a));
    cout<<d[t]<<'\\n';
    for(int u:a) cout<<u<<' ';
}`
const dsu=`vi p,sz;
int root(int u){
    if(p[u]==u) return u;
    return p[u]=root(p[u]);
}
bool join(int u,int v){
    u=root(u);v=root(v);
    if(u==v) return false;
    if(sz[u]<sz[v]) swap(u,v);
    p[v]=u;sz[u]+=sz[v];
    return true;
}
void init(int n){
    p.resize(n+1);sz.assign(n+1,1);
    iota(all(p),0);
}
`
function algo(id,title,intro,core,method,example,trap,advanced,formula,pseudo,io,code){
const demos={
 bfs:['4 4 1 4\n1 2\n1 3\n2 4\n3 4','2\n1 2 4'],
 dfs:['5 3\n1 2\n1 3\n2 4','2\n0 1 1 2 0'],
 dijkstra:['3 3 1 2\n1 2 7\n1 3 2\n3 2 1','3\n1 3 2'],
 bellman:['3 3 1\n1 2 4\n2 3 -6\n1 3 1','0 4 -2'],
 floyd:['3 3\n1 3 9\n1 2 4\n2 3 2','0 4 6\nINF 0 2\nINF INF 0'],
 dsu:['4 5\n1 1 2\n2 2 3\n1 3 4\n1 1 3\n2 2 4','NO\nYES'],
 prim:['3 3\n1 2 3\n1 3 4\n2 3 2','5'],
 kruskal:['4 4\n1 2 1\n2 3 2\n1 3 3\n3 4 6','9']
}
const block=s=>'<pre><code>'+esc(s)+'</code></pre>'
lessons.push({id,title,chapter:'Bổ sung · Thuật toán đồ thị',intro,core,method,example,trap,advanced,formula,lab:'graph',html:'<details><summary>Mã giả và C++11 · '+title+'</summary>'+block(pseudo)+'<p>Đỉnh đánh số từ 1 đến n. Giả sử n ≥ 1, mã đỉnh hợp lệ, trị tuyệt đối trọng số ≤ 10⁹, tổng chi phí hữu hạn nằm trong (−INF, INF).</p><p>'+esc(io)+'</p>'+block(pre+code)+'<h3>Đầu vào mẫu</h3>'+block(demos[id][0])+'<h3>Kết quả</h3>'+block(demos[id][1])+'</details>'})
}
algo('bfs','BFS · Duyệt theo chiều rộng','Mỗi bước được đi qua một cạnh. Muốn ít bước nhất, hãy xét hết các đỉnh cách một bước trước khi đi xa hơn.',
'Dùng hàng đợi FIFO, vào trước ra trước. Với đồ thị không trọng số, d[v] là số cạnh ít nhất từ nguồn tới v. INF đánh dấu chưa thăm. Mảng p lưu đỉnh ngay trước trên đường tìm được.',
'Gán d[s] = 0, đưa s vào hàng đợi. Lấy u ở đầu, duyệt từng hàng xóm v chưa thấy, gán d[v] = d[u] + 1 và p[v] = u ngay khi đưa vào. Lần theo p từ đích rồi đảo thứ tự.',
'Với 1→2, 1→3, 2→4, 3→4, hàng đợi lần lượt là [1], [2,3], [3,4], [4], []. Đỉnh 4 nhận cha 2 và khoảng cách 2. Đường khác qua 3 cũng dài 2.',
'Đánh dấu khi lấy ra có thể làm một đỉnh vào hàng nhiều lần. Khi s = t, đường chỉ có một đỉnh và độ dài bằng 0.',
'Hàng đợi xử lí các lớp theo khoảng cách không giảm. Nếu có đường ngắn hơn tới v thì đỉnh ngay trước v trên đường đó đã được xử lí sớm hơn, trái với việc v còn mới. Mỗi đỉnh vào hàng tối đa một lần.',
'O(V + E) thời gian và bộ nhớ kể cả danh sách kề. Chỉ tối ưu số cạnh.',
'push(s)\nwhile Q khác rỗng\n  u ← pop_front()\n  với mỗi v chưa thấy kề u\n    ghi khoảng cách và cha, push(v)',
'n m s t rồi m cạnh có hướng u v. In số cạnh và đường đi, hoặc NO nếu không tới. Với đồ thị vô hướng, thêm cạnh ngược.',
main+`    int n,m,s,t;cin>>n>>m>>s>>t;
    vector<vi> g(n+1);
    while(m--){int u,v;cin>>u>>v;g[u].pb(v);}
    queue<int> q;vl d(n+1,INF);vi p(n+1);
    q.push(s);d[s]=0;
    while(!q.empty()){
        int u=q.front();q.pop();
        for(int v:g[u]) if(d[v]==INF){
            d[v]=d[u]+1;p[v]=u;q.push(v);
        }
    }
`+path)
algo('dfs','DFS · Duyệt theo chiều sâu','Đi dọc một nhánh đến khi hết lối mới, sau đó quay lại chỗ rẽ gần nhất.',
'Đệ quy dùng ngăn xếp lời gọi. Có thể thay bằng stack lưu đỉnh và vị trí cạnh tiếp theo. Với đồ thị vô hướng, mỗi lần khởi động DFS từ một đỉnh chưa thăm tìm được một thành phần liên thông.',
'Đánh dấu lúc đi vào. Lưu p[v] = u trước khi xuống đỉnh v. Nếu danh sách kề của u đã xét hết, lấy u khỏi stack. Lặp từ mọi đỉnh chưa thăm để phủ cả đồ thị.',
'Cạnh vô hướng 1–2, 1–3, 2–4 và đỉnh cô lập 5. Theo thứ tự nhập, stack đi từ [1] tới [1,2,4], lùi về [1] rồi sang [1,3]. Gốc tiếp theo là 5. Có hai thành phần.',
'DFS tìm một đường đi nhưng có thể vòng xa. Đồ thị có hướng cần phân biệt liên thông yếu và liên thông mạnh.',
'Mọi đỉnh đánh dấu đều có đường về gốc theo cha. Nếu bỏ sót một đỉnh cùng thành phần thì trên đường từ gốc phải có một cạnh từ đỉnh đã duyệt tới đỉnh chưa duyệt. Khi xét cạnh đó, DFS đã phải thăm nó.',
'O(V + E) thời gian và bộ nhớ. Ngăn xếp tường minh tránh tràn ngăn xếp lời gọi khi đồ thị sâu.',
'với mỗi gốc chưa thấy\n  tăng số thành phần, đẩy gốc\n  khi stack còn đỉnh\n    còn hàng xóm mới thì đi xuống, hết thì lùi',
'n m rồi m cạnh vô hướng u v. In số thành phần, sau đó là cha từng đỉnh theo thứ tự 1..n. Gốc có cha 0.',
main+`    int n,m;cin>>n>>m;
    vector<vi> g(n+1);
    while(m--){int u,v;cin>>u>>v;g[u].pb(v);g[v].pb(u);}
    vi seen(n+1),it(n+1),p(n+1);
    int cnt=0;
    for(int s=1;s<=n;s++) if(!seen[s]){
        cnt++;stack<int> st;st.push(s);seen[s]=1;
        while(!st.empty()){
            int u=st.top();
            if(it[u]==(int)g[u].size()){st.pop();continue;}
            int v=g[u][it[u]++];
            if(!seen[v]){seen[v]=1;p[v]=u;st.push(v);}
        }
    }
    cout<<cnt<<'\\n';
    for(int i=1;i<=n;i++) cout<<p[i]<<' ';
}`)
algo('dijkstra','Dijkstra · Đường ngắn nhất từ một nguồn','Nếu không đoạn đường nào có độ dài âm, đỉnh gần nhất đang chờ sẽ không thể được cải thiện bằng cách đi vòng qua các đỉnh xa hơn.',
'Relaxation là thử đi đến v qua u. Nếu d[u] + w < d[v], thay d[v] và cha. Min-heap lưu cặp (khoảng cách, đỉnh), ưu tiên khoảng cách nhỏ nhất.',
'Đặt d[s] = 0. Lấy cặp (du,u) nhỏ nhất. Bỏ nếu du khác d[u] vì đã có bản tốt hơn. Nếu còn hợp lệ, thử nới từng cạnh đi ra, đẩy bản mới khi cải thiện. Truy vết ngược theo cha.',
'Cạnh 1→2 giá 7, 1→3 giá 2, 3→2 giá 1. Sau 1, heap chứa (2,3) và (7,2). Qua 3 ta thêm (3,2). Bản (7,2) về sau đã cũ. Đường 1→3→2 tốn 3.',
'Không chốt khi vừa đưa vào heap. Nếu có cạnh âm hãy đổi thuật toán. Với đích không tới được, kiểm tra INF trước truy vết.',
'Xét đường ngắn nhất đến đỉnh vừa lấy hợp lệ u. Đỉnh chưa chốt đầu tiên trên đường đã được nới từ tiền nhiệm đã chốt, nên có nhãn không lớn hơn chi phí tới u vì trọng số không âm. u lại có nhãn nhỏ nhất, vậy nhãn u đã tối ưu.',
'O(V + E log(E + 2)) với heap lưu bản cũ, bộ nhớ O(V + E). Trọng số ≥ 0.',
'd[s] ← 0, đẩy (0,s)\nlấy nhỏ nhất, bỏ bản cũ\nvới cạnh u→v cải thiện được\n  sửa d[v], p[v] và đẩy nhãn mới',
'n m s t rồi m cạnh có hướng u v w. In khoảng cách và đường đi, NO nếu không tới, INVALID nếu có cạnh âm.',
main+`    int n,m,s,t;cin>>n>>m>>s>>t;
    vector<vpii> g(n+1);
    while(m--){
        int u,v,w;cin>>u>>v>>w;
        if(w<0){cout<<"INVALID";return 0;}
        g[u].pb({v,w});
    }
    priority_queue<pli,vpli,greater<pli>> q;
    vi p(n+1);vl d(n+1,INF);
    d[s]=0;q.push({0,s});
    while(!q.empty()){
        ll du=q.top().fi;int u=q.top().se;q.pop();
        if(du!=d[u]) continue;
        for(auto e:g[u]){
            int v=e.fi,w=e.se;
            if(du+w<d[v]){
                d[v]=du+w;p[v]=u;q.push({d[v],v});
            }
        }
    }
`+path)
algo('bellman','Bellman–Ford · Cạnh âm','Đi qua một cạnh có thể được hoàn lại chi phí. Vì vậy, một đỉnh đã xét vẫn có thể rẻ hơn về sau.',
'Mỗi lượt thử nới mọi cạnh có đầu xuất phát đã tới được. Phiên bản dùng hai mảng đảm bảo lượt i chỉ dùng thông tin từ lượt i − 1. Sau lượt i, d[v] là chi phí nhỏ nhất với tối đa i cạnh. Phòng thực hành cập nhật trực tiếp trên cùng mảng, nên có thể lan qua nhiều cạnh ngay trong một lượt. Hai cách cho cùng kết luận cuối cùng.',
'Đặt nguồn bằng 0, còn lại INF. Lặp tối đa V − 1 lượt. Dừng khi không đổi. Thử một lượt nữa, nếu vẫn giảm thì có chu trình âm tới được từ nguồn.',
'Cho 1→2 giá 4, 2→3 giá −6, 1→3 giá 1. Với hai mảng, lượt 1 có [0,4,1], lượt 2 có [0,4,−2] vì 4 − 6 = −2.',
'Không cộng INF với cạnh âm. Chu trình âm ở thành phần không tới được không ảnh hưởng nguồn. Muốn kết luận một đích cụ thể không có cực tiểu, chu trình còn phải đi tới đích đó.',
'Nếu không có chu trình âm tới được, bỏ chu trình khỏi đường đi không làm tăng chi phí. Một đường đơn có tối đa V − 1 cạnh. Nếu lượt V vẫn tốt hơn thì đường cải thiện phải chứa chu trình âm.',
'Quét cạnh O(VE), bản hai mảng có thêm chi phí sao chép. Mã dưới sao chép chỉ các đỉnh đích phân biệt để đạt O(V + VE) thời gian, O(V + E) bộ nhớ.',
'd[s] ← 0\nmỗi lượt, đặt next bằng d ở các đỉnh đích\n  next[v] ← min(next[v], d[u] + w) nếu tới u\n  cập nhật d, kiểm tra thay đổi ở lượt V',
'n m s rồi m cạnh có hướng u v w. In NEGATIVE nếu tồn tại chu trình âm tới được từ s. Nếu không, in d[1..n], dùng INF cho đỉnh không tới.',
`struct Edge{int u,v,w;};
`+main+`    int n,m,s;cin>>n>>m>>s;
    vector<Edge> a(m);vi dest,seen(n+1);
    for(auto &e:a){
        cin>>e.u>>e.v>>e.w;
        if(!seen[e.v]){seen[e.v]=1;dest.pb(e.v);}
    }
    vl d(n+1,INF),b(n+1);d[s]=0;
    for(int i=1;i<=n;i++){
        bool change=false;
        for(int v:dest) b[v]=d[v];
        for(auto e:a) if(d[e.u]!=INF)
            b[e.v]=min(b[e.v],d[e.u]+e.w);
        for(int v:dest) if(b[v]<d[v]){d[v]=b[v];change=true;}
        if(!change) break;
        if(i==n){cout<<"NEGATIVE";return 0;}
    }
    for(int i=1;i<=n;i++){
        if(d[i]==INF) cout<<"INF ";
        else cout<<d[i]<<' ';
    }
}`)
algo('floyd','Floyd–Warshall · Mọi cặp đỉnh','Hôm nay được phép đi qua thêm một trạm k. Đường tốt nhất từ i đến j có cải thiện không?',
'Dùng ma trận d. Khởi tạo d[i][i] = 0, các ô khác INF, lấy min với từng cạnh trực tiếp. Ở bước k, cho phép các đỉnh trung gian từ 1 tới k. Xét đường cũ và đường qua k.',
'Đặt k ở vòng ngoài. Với từng i, j, nếu cả hai nửa hữu hạn, cập nhật d[i][j] = min(d[i][j], d[i][k] + d[k][j]). Kiểm tra đường chéo âm.',
'1→3 giá 9, 1→2 giá 4, 2→3 giá 2. Khi k = 2, d[1][3] giảm từ 9 xuống 6. Không tự thêm chiều ngược cho đồ thị có hướng.',
'Đặt k trong cùng có thể dùng các kết quả chưa hoàn thiện. Giữ cạnh nhỏ nhất nếu đọc nhiều cạnh trùng cặp.',
'Nếu không có chu trình âm, chọn được đường tối ưu đơn. Hoặc nó tránh k, hoặc tách tại k thành hai đường chỉ có trung gian nhỏ hơn k. Nếu d[k][k] âm, những cặp đi tới rồi rời được k không có chi phí nhỏ nhất hữu hạn.',
'O(V³ + E) thời gian, O(V²) bộ nhớ. Cạnh âm được phép.',
'khởi tạo đường chéo và các cạnh\ncho k từ 1 đến V\n  với mọi cặp i,j thử nối qua k\nkiểm tra d[i][i] < 0',
'n m rồi m cạnh có hướng u v w. In NEGATIVE nếu đồ thị có chu trình âm ở bất kì đâu. Nếu không, in ma trận khoảng cách. Chặn dưới tại −INF để tránh tràn khi có chu trình âm.',
main+`    int n,m;cin>>n>>m;
    vector<vl> d(n+1,vl(n+1,INF));
    for(int i=1;i<=n;i++) d[i][i]=0;
    while(m--){int u,v;ll w;cin>>u>>v>>w;d[u][v]=min(d[u][v],w);}
    for(int k=1;k<=n;k++)
        for(int i=1;i<=n;i++) if(d[i][k]!=INF)
            for(int j=1;j<=n;j++) if(d[k][j]!=INF)
                d[i][j]=min(d[i][j],max(-INF,d[i][k]+d[k][j]));
    for(int i=1;i<=n;i++) if(d[i][i]<0){cout<<"NEGATIVE";return 0;}
    for(int i=1;i<=n;i++){
        for(int j=1;j<=n;j++)
            if(d[i][j]==INF) cout<<"INF ";else cout<<d[i][j]<<' ';
        cout<<'\\n';
    }
}`)
algo('dsu','DSU · Quản lí các tập rời nhau','Hai đỉnh đã cùng nhóm chưa? Có thể trả lời mà không cần duyệt lại toàn bộ đồ thị.',
'Mỗi nhóm có một gốc đại diện. root(x) lần theo cha tới gốc, đồng thời nén đường đi. join(a,b) gắn gốc cây nhỏ vào gốc cây lớn nếu khác nhóm.',
'Khởi tạo p[i] = i, sz[i] = 1. Tìm hai gốc. Nếu trùng, trả về false. Nếu khác, đổi chỗ cho gốc lớn đứng trước, nối và cộng kích thước.',
'Ghép 1–2, 3–4 rồi 1–3. Khi ưu tiên gốc thứ nhất lúc bằng cỡ, p[4] = 3 và p[3] = 1. Gọi root(4) khiến p[4] thành 1.',
'So sánh p[a] với p[b] có thể sai nếu đường đi chưa nén. Kích thước chỉ đáng tin ở gốc.',
'Mỗi phép ghép thành công hợp nhất đúng hai cây mà không tạo vòng. Nén đường đi chỉ đổi cha tới cùng gốc, nên bảo toàn phân hoạch. Nếu chỉ ghép theo kích thước, độ sâu tăng một lần khi nhóm ít nhất tăng gấp đôi.',
'Khởi tạo O(V), bộ nhớ O(V). Nén đường đi và ghép theo cỡ cho O(α(V)) khấu hao mỗi phép, α là hàm Ackermann ngược.',
'find(x) ← gốc, nén đường\nunion(a,b) ← nối gốc nhỏ vào gốc lớn nếu khác nhau',
'n q rồi q dòng gồm op u v. op = 1 để ghép, op = 2 để in YES nếu cùng nhóm, NO nếu khác.',
dsu+main+`    int n,q;cin>>n>>q;init(n);
    while(q--){
        int op,u,v;cin>>op>>u>>v;
        if(op==1) join(u,v);
        else cout<<(root(u)==root(v)?"YES":"NO")<<'\\n';
    }
}`)
const mstIO='n m rồi m cạnh vô hướng u v w. In tổng trọng số MST hoặc NO nếu không liên thông. Với n = 1, kết quả là 0.'
algo('prim','Prim · Mở rộng cây khung','Nối mọi điểm bằng một mạng dây có tổng chi phí thấp nhất. Bắt đầu từ một điểm và mỗi lần nối thêm một điểm mới.',
'Cây khung của đồ thị vô hướng liên thông có V − 1 cạnh và không có chu trình. MST tối thiểu hóa tổng trọng số. Prim lấy cạnh nhẹ nhất băng qua lát cắt giữa tập đã chọn và phần còn lại.',
'Đẩy (0,1) làm mốc. Lấy cạnh nhẹ nhất có đỉnh đích chưa vào cây. Cộng trọng số, đánh dấu đích rồi thêm các cạnh mới đi ra. Nếu chưa đủ n đỉnh khi heap cạn, không có MST.',
'Đồ thị 1–2 giá 3, 1–3 giá 4, 2–3 giá 2. Từ 1, chọn 1–2 rồi 2–3. Tổng 5. Đường trong cây từ 1 tới 3 dài 5, dù cạnh trực tiếp chỉ dài 4.',
'Dijkstra đưa tổng chi phí từ nguồn vào heap. Prim đưa riêng giá cạnh nối. Prim chấp nhận trọng số âm.',
'Thêm cạnh nhẹ nhất qua lát cắt vào một MST chứa các lựa chọn trước. Nếu cạnh mới chưa có, chu trình tạo ra phải có một cạnh khác băng qua cùng lát cắt. Thay cạnh đó không làm tăng chi phí và vẫn giữ các lựa chọn trước.',
'O(V + E log(E + 2)) thời gian, O(V + E) bộ nhớ. Tối thiểu hóa tổng chi phí mạng.',
'đẩy (0,1)\nlấy cạnh nhẹ nhất tới đỉnh mới\n  cộng giá, đánh dấu, đẩy cạnh ra\nkiểm tra đã đủ V đỉnh',
mstIO,main+`    int n,m;cin>>n>>m;
    vector<vpii> g(n+1);
    while(m--){
        int u,v,w;cin>>u>>v>>w;
        g[u].pb({v,w});g[v].pb({u,w});
    }
    priority_queue<pii,vpii,greater<pii>> q;
    q.push({0,1});vi used(n+1);ll sum=0;int cnt=0;
    while(!q.empty()){
        int w=q.top().fi,u=q.top().se;q.pop();
        if(used[u]) continue;
        used[u]=1;sum+=w;cnt++;
        for(auto e:g[u]) if(!used[e.fi]) q.push({e.se,e.fi});
    }
    if(cnt==n) cout<<sum;else cout<<"NO";
}`)
algo('kruskal','Kruskal · Ghép các thành phần','Có bảng giá tất cả các đoạn dây. Xét từ rẻ tới đắt và bỏ đoạn nối hai điểm đã thông nhau.',
'Ban đầu mỗi đỉnh là một cây. DSU cho biết hai đầu cạnh thuộc cây nào. Chỉ nhận cạnh nối hai cây khác nhau. Đồ thị vô hướng không liên thông chỉ có rừng khung nhỏ nhất.',
'Sắp xếp cạnh tăng theo trọng số. Với mỗi cạnh, gọi join. Chỉ khi join thành công mới cộng giá và tăng số cạnh. Dừng khi đủ V − 1 cạnh.',
'Các cạnh 1–2 giá 1, 2–3 giá 2, 1–3 giá 3, 3–4 giá 6. Nhận hai cạnh đầu, loại cạnh thứ ba vì khép vòng, nhận cạnh cuối. Tổng 9.',
'Cùng trọng số có thể cho nhiều MST. Một cạnh nặng nhất trong chu trình chỉ chắc chắn bị loại khỏi mọi MST nếu nó nặng nhất duy nhất.',
'Tại lúc nhận cạnh, xét lát cắt tách thành phần chứa một đầu cạnh. Cạnh nhẹ hơn qua lát cắt đã phải được xét và nối trước, vô lí. Theo tính chất lát cắt, lựa chọn an toàn. Tính chất chu trình cũng suy ra bằng thay cạnh nặng nhất duy nhất bằng cạnh nhẹ hơn sau khi cắt cây.',
'O(V + E log(E + 2)) thời gian, O(V + E) bộ nhớ. Đủ V − 1 lần ghép thành công thì có cây khung.',
'sắp cạnh tăng dần\nvới mỗi cạnh nối hai gốc khác nhau\n  hợp nhất, cộng trọng số\nkiểm tra đủ V − 1 cạnh',
mstIO,dsu+main+`    int n,m;cin>>n>>m;init(n);
    vector<pair<int,pii>> a(m);
    for(auto &e:a) cin>>e.se.fi>>e.se.se>>e.fi;
    sort(all(a));ll sum=0;int cnt=0;
    for(auto e:a) if(join(e.se.fi,e.se.se)){
        sum+=e.fi;
        if(++cnt==n-1) break;
    }
    if(cnt==n-1) cout<<sum;else cout<<"NO";
}`)
function add(lesson,level,q,a,hint,solution,type){
let options=Array.isArray(a)?a.slice():undefined,answer=options?options[0]:a
if(options){
 if(options.length===2) options=['Đúng','Sai']
 else {const k=(questions.length*7+Math.floor(questions.length/3))%options.length; [options[0],options[k]]=[options[k],options[0]]}
}
questions.push({id:'tin'+String(questions.length+1).padStart(2,'0'),lesson:typeof lesson==='number'?'b'+lesson:lesson,level,q,options,answer,hint,solution,type:type||(options?(options.length===2?'Đúng/sai':'Trắc nghiệm'):'Trả lời ngắn')})
}
add(1,1,'Thành phần nào quyết định việc cấp thời gian CPU cho các tiến trình?',['Hệ điều hành','Trình soạn thảo','Màn hình','Tệp văn bản'],'Tìm phần mềm điều phối tài nguyên chung.','Bộ lập lịch của hệ điều hành chọn tiến trình được chạy. Trình soạn thảo là một ứng dụng cần được cấp thời gian, màn hình là thiết bị ra còn tệp chỉ chứa dữ liệu.')
add(2,1,'Muốn giữ nguyên bản gốc và thử sửa độc lập, thao tác nào phù hợp?',['Sao chép sang thư mục khác','Đổi tên bản gốc','Tạo đường tắt','Di chuyển tệp'],'Cần hai bản có nội dung độc lập.','Sao chép tạo thêm tệp. Đổi tên và di chuyển vẫn chỉ có một tệp. Đường tắt dẫn tới bản gốc nên mở qua nó rồi sửa vẫn làm thay đổi bản gốc.')
add(3,1,'Một ứng dụng miễn phí vẫn có thể hạn chế quyền phát hành lại mã nguồn.', ['Đúng','Sai'],'Phân biệt giá và quyền pháp lí.','Nhà phát triển có thể cho sử dụng miễn phí nhưng vẫn giữ quyền phân phối mã. Phải đọc giấy phép trước khi sửa và phát hành lại.')
add(4,1,'Khi máy tính mất điện hoàn toàn, bộ phận nào thường mất dữ liệu đang giữ?',['RAM','SSD','HDD','Thẻ nhớ'],'Phân biệt bộ nhớ làm việc và lưu trữ lâu dài.','RAM thông thường cần điện để duy trì dữ liệu. SSD, HDD và thẻ nhớ lưu dữ liệu đã ghi ngay cả khi ngắt nguồn.')
add(5,1,'Thiết bị nào vừa nhận thao tác của người dùng vừa hiển thị hình ảnh?',['Màn hình cảm ứng','Loa thường','Chuột quang thông thường','Máy chiếu chỉ có chức năng chiếu'],'Tìm cả đường dữ liệu vào và ra.','Màn hình xuất hình ảnh. Lớp cảm ứng nhận tọa độ ngón tay đưa vào máy, nên thiết bị có cả hai vai trò.')
add(6,1,'Chỉ cần đọc tài liệu chung, nên xin mức quyền tối thiểu nào?',['Xem','Nhận xét','Chỉnh sửa','Sở hữu'],'Không cần ghi thêm dữ liệu.','Quyền xem đáp ứng yêu cầu đọc. Các quyền còn lại cho thêm khả năng thao tác không cần thiết, làm tăng rủi ro sửa nhầm.')
add(7,1,'Cú pháp nào thường dùng để giới hạn tìm kiếm vào một miền trên Google?',['site:edu.vn','filetype:edu.vn','"edu.vn"','-edu.vn'],'Tên toán tử gắn với website.','site: giới hạn miền. filetype: chỉ loại tệp, ngoặc kép yêu cầu cụm từ, còn dấu trừ thường loại trừ từ khóa.')
add(8,1,'Trường thư nào giúp ẩn danh sách địa chỉ người nhận được nhập vào trường đó?','Bcc','Tên viết tắt tiếng Anh gồm ba chữ cái.','Bcc là bản sao ẩn. Địa chỉ trong To và Cc vẫn hiển thị cho những người nhận thư.')
add(9,1,'Người tự xưng là bạn học nhắn xin mã xác nhận tài khoản của em. Nên làm gì?',['Giữ kín mã và gọi số đã biết của bạn','Gửi mã rồi hỏi lại','Đăng ảnh chứa mã lên nhóm','Chuyển mã qua một ứng dụng khác'],'Kênh gửi khác không thay đổi tính bí mật của mã.','Không chia sẻ mã xác nhận. Dùng số đã biết từ trước để kiểm tra danh tính, vì tài khoản nhắn tới có thể không do bạn kiểm soát.')
add(10,1,'Thao tác nào chỉ khai thác dữ liệu mà không đổi bản ghi?',['Đếm số sách đang mượn','Sửa tên sách','Thêm phiếu mượn','Xóa thẻ cũ'],'Kết quả được tính từ dữ liệu sẵn có.','Đếm chỉ đọc dữ liệu để tổng hợp. Ba thao tác còn lại lần lượt thay đổi, thêm hoặc loại bỏ bản ghi.')
add(11,1,'Quy tắc “điểm phải nằm từ 0 đến 10” chủ yếu thể hiện yêu cầu gì?',['Toàn vẹn dữ liệu','Nén tệp','Sắp xếp giảm dần','Phân tán dữ liệu'],'Xét miền giá trị hợp lệ.','Ràng buộc miền loại những giá trị không hợp lệ. Nó không quyết định cách nén, thứ tự hiển thị hay vị trí lưu dữ liệu.')
add(12,1,'Đâu là một hệ quản trị cơ sở dữ liệu?',['PostgreSQL','Bảng HocSinh','Một dòng điểm','Trang in học bạ'],'Tìm phần mềm quản lí nhiều bảng.','PostgreSQL định nghĩa, lưu và truy vấn dữ liệu. Bảng và dòng là dữ liệu, còn trang in là kết quả khai thác.')
add(13,1,'Trong một bảng quan hệ, một hàng mô tả một học sinh được gọi là gì?',['Bản ghi','Trường','Miền giá trị','Hệ quản trị'],'Đọc theo chiều ngang.','Bản ghi tập hợp các giá trị về một đối tượng. Trường là cột, miền giá trị giới hạn giá trị hợp lệ của trường.')
add(1,2,'Một CPU một lõi vẫn có thể cho cảm giác hai ứng dụng cùng hoạt động. Vì sao?',['Hệ điều hành luân phiên cấp thời gian','RAM tự chạy lệnh thay CPU','Máy tạo thêm lõi vật lí','Hai tệp hợp thành một tiến trình'],'Xét điều xảy ra trong một khoảng thời gian ngắn.','CPU chuyển nhanh giữa các công việc theo lịch. Mỗi ứng dụng có cơ hội tiến lên trong khoảng quan sát, dù không cần tạo thêm lõi vật lí.')
add(2,2,'Đổi tên baocao.txt thành baocao.pdf đảm bảo có tài liệu PDF hợp lệ.',['Sai','Đúng'],'So sánh tên tệp và cấu trúc các byte bên trong.','Thao tác chỉ sửa tên, còn byte vẫn theo định dạng văn bản cũ. Muốn tạo PDF cần dùng chức năng xuất hoặc chuyển đổi định dạng thực sự.')
add(3,2,'Một ứng dụng chạy trong trình duyệt. Có thể kết luận chắc chắn điều gì?',['Trình duyệt là môi trường tương tác','Mọi mã nguồn đều mở','Ứng dụng luôn miễn phí','Dữ liệu luôn chỉ lưu cục bộ'],'Tách cách truy cập khỏi giấy phép.','Trình duyệt cho phép tương tác với ứng dụng web. Giá, giấy phép và nơi lưu phụ thuộc chính sách và thiết kế của từng ứng dụng.')
add(4,2,'Hai bit đầu vào đều bằng 1. Cổng nào cho kết quả 0?',['XOR','AND','OR','Cả AND và OR'],'XOR kiểm tra hai bit khác nhau.','1 XOR 1 = 0 vì hai bit giống nhau. AND được 1 vì cả hai cùng bằng 1, OR cũng được 1 vì có ít nhất một bit bằng 1.')
add(5,2,'Muốn laptop và máy chiếu hiện cùng nội dung khi đã kết nối, nên chọn chế độ nào?',['Nhân đôi','Mở rộng','Chỉ màn hình máy tính','Chỉ màn hình thứ hai'],'Cả hai thiết bị đều cần nhận cùng khung hình.','Nhân đôi xuất cùng nội dung. Mở rộng tạo hai vùng làm việc riêng, hai chế độ còn lại chỉ bật một màn hình.')
add(6,2,'Vì sao đồng bộ hai chiều chưa thay thế được bản sao lưu độc lập?',['Lệnh xóa có thể lan sang thiết bị khác','Đồng bộ luôn xóa tệp cũ','Đồng bộ không bao giờ cần mạng','Bản sao lưu phải đặt ngay cạnh bản chính'],'Xem điều xảy ra sau thao tác xóa nhầm.','Đồng bộ có thể đưa các bản về cùng trạng thái đã xóa. Bản sao độc lập còn giữ trạng thái trước sự cố, giúp phục hồi ngay cả khi không còn lịch sử phiên bản.')
add(8,2,'An ở To, Bình ở Cc và Chi ở Bcc. Chi có thấy địa chỉ An và Bình trong thư gốc thông thường không?',['Có, cả hai','Chỉ thấy An','Chỉ thấy Bình','Không thấy ai'],'Bcc ẩn người nào?','Bcc ẩn địa chỉ Chi với các người nhận khác. Các trường To và Cc vẫn công khai với Chi, nên Chi thấy cả hai địa chỉ.')
add(11,2,'Lưu tên lớp ở mọi hàng học sinh. Đổi tên lớp nhưng sót một số hàng. Vấn đề trực tiếp là gì?',['Dữ liệu không nhất quán','Mất toàn bộ khóa chính','Máy chủ hết RAM','Tăng số bảng'],'Một đối tượng đang có hai tên cùng thời điểm.','Tên lớp bị lặp khiến một lần thay đổi phải cập nhật nhiều chỗ. Sửa thiếu làm thông tin cùng lớp mâu thuẫn. Tách tên sang bảng Lop giúp tránh lỗi này.')
add(12,2,'Năm mươi máy khách cùng đọc một CSDL đặt trọn trên một máy chủ. Đây vẫn có thể là CSDL tập trung.',['Đúng','Sai'],'Đếm nơi lưu và quản lí dữ liệu, đừng đếm người dùng.','Cơ sở dữ liệu vẫn đặt tập trung ở một máy chủ. Nhiều máy khách chỉ thể hiện có nhiều điểm truy cập.')
add(13,2,'Hai học sinh có maHS khác nhau và cùng maLop hợp lệ. Điều này có vi phạm khóa ngoài maLop không?',['Không, nhiều hàng có thể tham chiếu cùng lớp','Có, mọi khóa ngoài đều duy nhất','Có, maHS phải bằng maLop','Có, mỗi lớp chỉ có một học sinh'],'Phân biệt phía một và phía nhiều.','Lop.maLop duy nhất ở bảng lớp. HocSinh.maLop ở phía nhiều được phép lặp, chỉ cần tham chiếu đến mã lớp đang tồn tại với các giá trị khác NULL.')
add(15,2,'Đăng nhập đúng nhưng chỉ được xem, không được sửa. Cơ chế nào giới hạn thao tác sau khi đăng nhập?',['Phân quyền','Sao lưu','Nén dữ liệu','Sắp xếp'],'Danh tính đã được xác thực.','Xác thực trả lời người dùng là ai. Phân quyền mới quyết định họ có được thực hiện thao tác sửa trên dữ liệu này hay không.')
add(16,2,'Nhiệm vụ nào trực tiếp kiểm tra khả năng phục hồi của một bản sao lưu?',['Khôi phục thử riêng và đối chiếu dữ liệu','Chỉ kiểm tra tên tệp','Đổi nhãn ổ đĩa','In danh sách tài khoản'],'Cần chứng minh dữ liệu có thể dùng lại.','Tên tệp không chứng minh nội dung nguyên vẹn. Khôi phục thử trên môi trường tách biệt và đối chiếu bản ghi giúp phát hiện bản sao thiếu hoặc không đọc được.')
add(4,3,'Truyền tệp 90 MB qua đường truyền 36 Mb/s. Bỏ qua hao hụt và dùng đơn vị thập phân. Cần bao nhiêu giây?','20','Đổi byte sang bit trước khi chia.','90 MB tương ứng 90 × 8 = 720 Mb. Thời gian bằng dung lượng chia tốc độ, tức 720/36 = 20 giây.')
add(5,3,'Ảnh 800 × 600 pixel, mỗi pixel gồm ba kênh 8 bit. Nếu lưu thô, bỏ phần phụ, kích thước bằng bao nhiêu byte?','1440000','Tính số byte trên một pixel.','Mỗi pixel chiếm 3 × 8 = 24 bit = 3 byte. Có 800 × 600 = 480 000 pixel. Tổng là 480 000 × 3 = 1 440 000 byte.')
add(7,3,'Cần tìm chính xác cụm “học kì I” trong tệp PDF thuộc miền edu.vn. Truy vấn nào phù hợp nhất?',['"học kì I" site:edu.vn filetype:pdf','học kì I -pdf','"edu.vn" site:pdf','filetype:edu.vn học kì I'],'Cần cả cụm chính xác, miền và loại tệp.','Đặt cụm trong ngoặc kép, dành site: cho miền và filetype: cho định dạng. -pdf có thể loại kết quả cần tìm, còn hai phương án cuối đặt sai loại dữ liệu cho toán tử.')
add(9,3,'Một nhóm nhờ đăng ảnh chụp bảng điểm có tên và số điện thoại để thông báo giờ họp. Em xử lí thế nào?','Chỉ đăng thông báo giờ họp trong kênh phù hợp, không đưa thông tin cá nhân lên.','Nội dung tối thiểu cần truyền là gì?','Tách giờ, địa điểm và đối tượng họp thành thông báo riêng. Chỉ gửi trong kênh lớp phù hợp. Ảnh điểm và số điện thoại không phục vụ mục tiêu, nên không đăng. Tự chấm 1 điểm cho mỗi ý gồm nhận diện thông tin riêng tư, tách nội dung cần gửi và chọn đúng kênh.','Tự luận')
add(10,3,'Mỗi lượt mượn có trường ngayTra để trống cho đến lúc trả. Muốn đếm số lượt đang mượn cần làm gì?',['Lọc ngayTra còn trống rồi đếm hàng','Đếm mọi hàng','Đếm số tên sách khác nhau','Chỉ lọc ngày mượn hôm nay'],'Dựa vào trạng thái của từng lượt.','Một lượt đang mở chưa có ngày trả. Lọc đúng điều kiện trước rồi đếm các hàng còn lại. Lượt mượn từ tuần trước vẫn có thể đang mở.')
add(13,3,'ThanhVien có khóa chính ghép (maHS, maCLB), đã chứa (1,A), (1,B), (2,A). Cặp nào vi phạm tính duy nhất nếu thêm vào?',['(1,B)','(2,B)','(3,A)','(1,C)'],'So sánh trọn cặp, giả sử mọi mã đều tồn tại.','Chỉ (1,B) trùng cả hai trường với một bản ghi có sẵn. Việc riêng maHS hoặc maCLB trùng không khiến khóa ghép trùng.')
add(14,3,'Bảng HocSinh có bốn điểm 7, 8, 8, 9. SELECT COUNT(*) FROM HocSinh WHERE diem >= 8; trả về số nào?','3','Đếm hàng thỏa điều kiện, kể cả điểm bằng nhau.','WHERE giữ lại 8, 8, 9. COUNT(*) đếm cả ba bản ghi, dù chỉ có hai giá trị điểm khác nhau.','Phân tích SQL')
add(14,3,'Lần lượt có An 8, Hà 9, Lan 6. SELECT hoTen FROM HocSinh WHERE diem > 7 ORDER BY diem DESC; cho thứ tự nào?',['Hà, An','An, Hà','Hà, An, Lan','Lan, An, Hà'],'Áp dụng WHERE trước khi xét thứ tự.','Điểm 6 của Lan không thỏa. DESC xếp từ lớn đến nhỏ, nên Hà 9 đứng trước An 8. SELECT chỉ hiển thị họ tên.')
add(14,3,'Viết SQL liệt kê maHS và hoTen của học sinh dưới 5 điểm trong HocSinh, theo maHS tăng dần.','SELECT maHS, hoTen FROM HocSinh WHERE diem < 5 ORDER BY maHS ASC;','Xác định cột hiển thị, điều kiện rồi thứ tự.','SELECT maHS, hoTen FROM HocSinh WHERE diem < 5 ORDER BY maHS ASC;\nDùng < thay vì ≤ để loại điểm đúng 5. ASC có thể lược vì mặc định tăng. Tự chấm 1 điểm cho bảng và cột, 1 điểm cho điều kiện, 1 điểm cho thứ tự.','Tự luận')
add(14,3,'Bảng mẫu có 18 hàng. UPDATE HocSinh SET diem = 9; không có WHERE. Bao nhiêu hàng nằm trong phạm vi cập nhật?','18','Xét phạm vi chọn hàng, dù một số điểm cũ đã là 9.','Không có WHERE nên tất cả 18 hàng thuộc phạm vi cập nhật. Số hàng thực sự thay đổi giá trị có thể ít hơn nếu một số điểm đã bằng 9.','Phân tích SQL')
add(15,3,'Giáo viên chỉ phụ trách môn Tin lớp 11A. Cấu hình quyền nào phù hợp nhất cho việc nhập điểm?',['Sửa điểm Tin của 11A','Sửa mọi môn của 11A','Sửa điểm Tin toàn trường','Chỉ xem điểm Tin của 11A'],'Xét đủ cả thao tác, môn học và lớp.','Nhập điểm cần quyền sửa nên chỉ xem là thiếu. Cho sửa ngoài môn hoặc ngoài lớp đều vượt nhiệm vụ. Giới hạn cả ba điều kiện mới đủ và đúng.')
add(6,4,'Nhóm có ba người cùng viết, giáo viên chỉ góp ý, cả lớp chỉ đọc. Thiết kế cách chia sẻ và cách phục hồi nếu một thành viên xóa nhầm nội dung.','Tách ba vai trò, giới hạn người nhận, lưu phiên bản độc lập.','Mỗi nhóm cần quyền gì và thay đổi nào có thể bị đồng bộ?','Cấp quyền chỉnh sửa cho nhóm, nhận xét cho giáo viên và xem cho lớp. Hạn chế liên kết trong phạm vi cần thiết, kiểm tra lại quyền. Lưu phiên bản độc lập hoặc dùng lịch sử phiên bản còn hiệu lực để phục hồi. Tự chấm 1 điểm cho phân quyền, 1 cho kiểm soát phạm vi, 1 cho phương án phục hồi.','Tự luận')
add(11,4,'Một bảng có maHS, hoTen, maLop, tenLop. Mỗi học sinh thuộc một lớp, mỗi mã lớp có một tên. Tách thành hai bảng và giải thích cách ngăn mã lớp không tồn tại.','Lop(maLop, tenLop) và HocSinh(maHS, hoTen, maLop), tham chiếu bắt buộc.','Tên lớp phụ thuộc vào mã nào?','Đặt Lop.maLop và HocSinh.maHS làm hai khóa chính. Đặt HocSinh.maLop NOT NULL và là khóa ngoài tham chiếu Lop.maLop, bật thực thi ràng buộc. Tên lớp chỉ lưu một lần nên đổi tên không cần sửa từng học sinh. Tự chấm 1 điểm cho tách bảng, 1 cho các khóa và 1 cho giải thích.','Tự luận')
add(13,4,'Lop có ba mã khác nhau A, B, C. Năm học sinh có mã lớp lần lượt A, A, B, NULL, B. Nối trong theo hai cột maLop bằng nhau. Kết quả có bao nhiêu hàng?','4','Mỗi hàng bên học sinh khớp tối đa một hàng lớp.','Hai hàng A khớp lớp A, hai hàng B khớp lớp B. NULL không cho phép so sánh bằng thành đúng. C không có học sinh nên không sinh hàng. Tổng 2 + 2 = 4.','Phân tích SQL')
add(14,4,'Viết SQL lấy hoTen và tenLop của học sinh đạt ít nhất 8 điểm, kể cả khi trùng họ tên. Dùng HocSinh(maHS, hoTen, maLop, diem) và Lop(maLop, tenLop).','SELECT HocSinh.hoTen, Lop.tenLop FROM HocSinh INNER JOIN Lop ON HocSinh.maLop = Lop.maLop WHERE HocSinh.diem >= 8;','Nối bằng mã lớp rồi lọc điểm.','SELECT HocSinh.hoTen, Lop.tenLop FROM HocSinh INNER JOIN Lop ON HocSinh.maLop = Lop.maLop WHERE HocSinh.diem >= 8;\nĐiều kiện ON ghép đúng lớp. WHERE giữ cả điểm 8. Không dùng DISTINCT vì hai học sinh có thể cùng tên và lớp. Tự chấm 1 điểm cho cột, 1 cho điều kiện nối và 1 cho lọc đúng, giữ đủ bản ghi.','Tự luận')
add('bfs',1,'BFS chuẩn lấy đỉnh theo quy tắc nào?',['Vào trước ra trước','Vào sau ra trước','Nhãn đỉnh lớn nhất','Bậc nhỏ nhất'],'Đỉnh ở lớp gần phải được xử lí trước lớp xa.','Hàng đợi FIFO đưa đỉnh mới vào cuối và lấy ở đầu. Nhờ đó các đỉnh của lớp hiện tại được xử lí trước lớp kế tiếp.')
add('dfs',1,'Cấu trúc nào mô phỏng trực tiếp các lời gọi đệ quy của DFS?',['Stack','Queue FIFO','Min-heap','Ma trận trọng số'],'Khi hết nhánh, cần quay về lời gọi gần nhất.','Stack lấy phần tử vào sau cùng ra trước. Mỗi khung lưu đỉnh và vị trí đang xét để tiếp tục đúng chỗ sau khi trở về.')
add('dijkstra',1,'Điều kiện trọng số tiêu chuẩn để Dijkstra bảo đảm đúng trên mọi đầu vào là gì?',['Mọi trọng số không âm','Mọi trọng số khác 0','Tổng trọng số không âm','Có ít nhất một cạnh dương'],'Xét khả năng giảm chi phí sau khi nối thêm một cạnh.','Từng cạnh phải có trọng số ≥ 0 để đi tiếp không làm giảm chi phí. Cạnh 0 hợp lệ. Tổng không âm không loại trừ một cạnh âm.')
add('bellman',1,'Với n đỉnh, một đường đi đơn có nhiều nhất bao nhiêu cạnh?',['n − 1','n','n + 1','2n'],'Đếm khoảng nối giữa các đỉnh không lặp.','Một đường đơn có tối đa n đỉnh phân biệt. Giữa n đỉnh liên tiếp có n − 1 cạnh. Đây là cơ sở cho số lượt nới khi không có chu trình âm liên quan.')
add('floyd',1,'Trong Floyd–Warshall chuẩn, biến nào thuộc vòng lặp ngoài cùng?',['Đỉnh trung gian k','Đỉnh đầu i','Đỉnh cuối j','Trọng số w'],'Mỗi giai đoạn cho phép thêm một đỉnh trung gian.','Cho k ở ngoài để mọi cặp được cập nhật xong với tập trung gian 1..k trước khi chuyển sang k + 1.')
add('prim',1,'Cây khung trên 12 đỉnh có bao nhiêu cạnh?','11','Cây liên thông và không có chu trình.','Khởi đầu với một đỉnh, mỗi lần thêm một cạnh nối được một đỉnh mới. Cần 12 − 1 = 11 cạnh để phủ 12 đỉnh.')
add('dsu',1,'Trong DSU, phép nào trả về đại diện của tập chứa x?',['find(x) hoặc root(x)','push(x)','pop()','sort()'],'Đi theo liên kết cha tới gốc.','find lần theo cha cho tới gốc và có thể nén đường đi. push và pop thuộc cấu trúc lưu phần tử, còn sort dùng để sắp xếp.')
add('bfs',2,'Tại sao BFS thường đánh dấu ngay khi đưa đỉnh vào hàng?',['Tránh nhiều đỉnh cha cùng đưa một đỉnh vào','Để sắp xếp danh sách kề','Để dùng được cạnh âm','Để bỏ mảng khoảng cách trong mọi bài'],'Nghĩ đến hai hàng xóm cùng trỏ tới đỉnh thứ ba.','Nếu 2 và 3 cùng tới 4, việc đánh dấu khi thêm từ 2 giúp 3 nhận ra 4 đã được phát hiện. Đỉnh 4 chỉ được thêm một lần và giữ cha đầu tiên.')
add('dfs',2,'DFS trên đồ thị không trọng số luôn tìm được đường ít cạnh nhất tới đích.',['Sai','Đúng'],'Xét tam giác với hai đường tới đích.','Với 1–2, 2–3 và 1–3, nếu thăm 2 trước thì cây DFS cho đường 1–2–3 dài 2. Cạnh trực tiếp 1–3 chỉ dài 1. Muốn tối ưu số cạnh, dùng BFS.')
add('dijkstra',2,'Min-heap lấy ra (9,4) trong khi d[4] = 6. Nên làm gì?',['Bỏ cặp vừa lấy','Đặt d[4] lại bằng 9','Xóa mọi cạnh tới 4','Kết luận có chu trình âm'],'So sánh chi phí đã lưu với nhãn tốt nhất.','Nhãn 9 là bản cũ trước một lần cải thiện xuống 6. Kiểm tra du != d[u] rồi continue giúp tránh quét lại các cạnh không cần thiết.','Phân tích code')
add('bellman',2,'Vì sao phải kiểm tra d[u] khác INF trước khi thử cạnh u→v có trọng số −3?',['INF hữu hạn trừ 3 có thể giả thành đường đi','Trọng số âm luôn bị cấm','Vì u phải là đích cuối','Để biến đồ thị thành vô hướng'],'INF trong chương trình chỉ là số lớn hữu hạn.','Khi d[u] = INF và d[v] = INF, biểu thức INF − 3 < INF vẫn đúng trong số học hữu hạn. Không kiểm tra sẽ gán khoảng cách giả dù chưa thể tới u.','Phân tích code')
add('floyd',2,'Có hai cạnh 1→2 trọng số 2 và 8. Khởi tạo d[1][2] bằng bao nhiêu?','2','Chưa dùng đỉnh trung gian nào.','Giữa các cạnh trực tiếp chọn chi phí nhỏ nhất là min(2,8) = 2. Ghi đè bằng cạnh cuối có thể làm mất phương án tốt hơn.')
add('prim',2,'Thuật toán Prim vẫn áp dụng được cho đồ thị vô hướng liên thông có cạnh âm.',['Đúng','Sai'],'Prim so sánh giá từng cạnh qua lát cắt.','Chứng minh đổi cạnh chỉ so sánh thứ tự trọng số. Một cạnh âm vẫn có thể là cạnh nhẹ nhất qua lát cắt. Cây không chứa chu trình nên không có chuyện đi vòng vô hạn.')
add('kruskal',2,'Kruskal bỏ cạnh nối hai đỉnh cùng thành phần vì sao?',['Thêm vào sẽ tạo chu trình','Cạnh đó chắc chắn âm','Hai đỉnh đều cô lập','Đồ thị đã chắc chắn liên thông'],'Đã có đường nối hai đầu cạnh.','Các cạnh nhận tạo rừng. Trong một cây có đúng một đường giữa hai đỉnh. Thêm cạnh nối hai đầu đường sẽ khép vòng, trong khi các thành phần khác vẫn chưa chắc đã được nối.')
add('dsu',2,'Nén đường đi làm thay đổi tập hợp các đỉnh thuộc từng thành phần.',['Sai','Đúng'],'Theo dõi gốc trước và sau khi nén.','Mỗi đỉnh trên đường được trỏ thẳng tới chính gốc cũ. Cha trực tiếp có thể đổi nhưng đại diện không đổi, nên phân hoạch giữ nguyên.')
add('bfs',3,'BFS từ 1 với danh sách kề theo thứ tự 1→2, 1→3, 2→4, 2→5, 3→5. Sau khi xử lí xong 1, 2, 3, hàng đợi từ đầu đến cuối là gì?',['4, 5','5, 4','4, 5, 5','3, 4, 5'],'Đánh dấu ngay khi đưa vào hàng.','Từ [1] sang [2,3]. Lấy 2 rồi thêm 4 và 5 được [3,4,5]. Lấy 3, đỉnh 5 đã được thấy nên không thêm. Còn [4,5].','Trace thuật toán')
add('dfs',3,'Đồ thị vô hướng có 7 đỉnh và các cạnh 1–2, 2–3, 3–1, 4–5, 5–6. Duyệt mọi đỉnh, DFS phải khởi động từ bao nhiêu gốc chưa thăm?','3','Nhớ cả đỉnh cô lập.','Từ 1 thăm được nhóm {1,2,3}. Từ 4 thăm được {4,5,6}. Đỉnh 7 đứng riêng cần một lần khởi động nữa. Tổng 3 lần.','Trace thuật toán')
add('dfs',3,'DFS đệ quy từ 1, xét hàng xóm tăng dần. Cạnh vô hướng 1–2, 1–3, 2–4, 3–4. Cha của 3 là đỉnh nào?','4','Đi hết nhánh 2 trước khi quay lại 1.','Thăm 1 rồi 2. Ở 2 bỏ qua 1, thăm 4. Từ 4 bỏ qua 2 rồi đến 3. Khi quay lại 1, đỉnh 3 đã có cha là 4.','Trace thuật toán')
add('dijkstra',3,'Từ 1 có các cạnh 1→2 giá 8, 1→3 giá 2, 3→2 giá 1, 2→4 giá 2, 3→4 giá 7. Khoảng cách nhỏ nhất đến 4 là bao nhiêu?','5','Cập nhật lại 2 sau khi lấy 3.','Sau nguồn, d[2] = 8 và d[3] = 2. Qua 3, d[2] giảm còn 3 và d[4] = 9. Qua 2, d[4] = min(9,3 + 2) = 5. Truy vết được 1→3→2→4.','Trace thuật toán')
add('bellman',3,'Bellman–Ford dùng hai mảng, nguồn 1, các cạnh 1→2 giá 2, 2→3 giá −4, 3→4 giá 1, 1→4 giá 8. Sau đúng hai lượt d[4] bằng bao nhiêu?','8','Hai lượt chỉ cho phép tối đa hai cạnh.','Lượt 1 có [0,2,∞,8]. Lượt 2 dùng nhãn của lượt 1 nên chỉ mới hạ d[3] xuống −2. d[4] vẫn là 8. Phải sang lượt 3 mới dùng được 3→4 để hạ xuống −1.','Trace thuật toán')
add('floyd',3,'Ngay trước pha k = 3 có d[1][4] = 12, d[1][3] = 5, d[3][4] = −2, không có chu trình âm. Sau pha này d[1][4] là bao nhiêu?','3','Ghép hai đoạn qua 3 rồi lấy min.','Đường qua 3 có giá 5 + (−2) = 3. So với giá cũ 12, công thức min(12,3) cho 3.','Trace thuật toán')
add('dsu',3,'Năm đỉnh rời nhau. Lần lượt join(1,2), join(2,3), join(1,3), join(4,5). Cuối cùng còn mấy tập?','2','Chỉ giảm số tập khi hai gốc khác nhau.','Bắt đầu 5 tập. Hai thao tác đầu giảm còn 3. 1 và 3 đã cùng tập nên lần thứ ba không đổi. Ghép 4 và 5 còn 2 tập.','Trace thuật toán')
add('prim',3,'Prim bắt đầu từ 1. Các cạnh vô hướng 1–2 giá 5, 1–3 giá 6, 2–3 giá 2, 2–4 giá 7, 3–4 giá 1. Cạnh thứ hai được nhận là cạnh nào?',['2–3','1–3','3–4','2–4'],'Sau lượt đầu, kiểm tra tập đỉnh đã chọn.','Từ 1 chọn 1–2 giá 5. Lát cắt {1,2} có các giá 6, 2, 7 nên chọn 2–3 giá 2. Cạnh 3–4 rẻ hơn nhưng lúc đó cả hai đầu còn ngoài cây.','Trace thuật toán')
add('kruskal',3,'Đồ thị vô hướng có 1–2 giá −2, 2–3 giá 1, 1–3 giá 2, 3–4 giá 4, 2–4 giá 8. Tổng trọng số MST là bao nhiêu?','3','Duyệt tăng dần và bỏ cạnh khép tam giác.','Nhận −2 và 1 để nối 1,2,3. Cạnh giá 2 tạo chu trình nên bỏ. Nhận giá 4 để nối đỉnh 4. Đủ 3 cạnh, tổng −2 + 1 + 4 = 3.','Trace thuật toán')
add('bfs',4,'Đồ thị phân lớp 1→2, 1→3, 2→4, 2→5, 3→4, 3→5, 4→6, 5→6, 1→7, 7→6. Có bao nhiêu đường ngắn nhất từ 1 tới 6 nếu mọi cạnh dài 1?','1','Xác định lớp của 6 trước khi đếm.','Lớp 1 gồm 2,3,7. Lớp 2 gồm 4,5,6. Muốn đạt 6 trong hai cạnh, đỉnh ngay trước phải ở lớp 1. Chỉ 7 thỏa. Bốn đường qua 4 hoặc 5 đều dài 3 nên không tính.')
add('dijkstra',4,'Với 1→2 giá 2, 1→3 giá 5 và 3→2 giá −6, chương trình dừng ngay khi lấy 2 khỏi heap lần đầu. Nó in gì và chi phí thật là bao nhiêu?',['In 2, đúng là −1','In 2, đúng là 2','In −1, đúng là 2','In 5, đúng là −6'],'Thử đường vòng qua đỉnh có nhãn lớn hơn.','Heap sau nguồn có (2,2) và (5,3), nên dừng ở 2 cho kết quả 2. Tuy nhiên đường 1→3→2 giá 5 − 6 = −1. Cạnh âm phá giả thiết chốt sớm. Dùng Bellman–Ford.','Phân tích code')
add('bellman',4,'Đồ thị chỉ có 1→2 giá 1, 2→3 giá −3, 3→2 giá 1 và 1→4 giá 6. Chu trình âm có tới được từ 1 không? Khoảng cách tới 4 có hữu hạn không?','Có, khoảng cách tới 4 bằng 6.','Kiểm tra cả hai chiều điều kiện đi từ nguồn tới chu trình và từ chu trình tới đích.','Từ 1 đến được 2. Chu trình 2→3→2 có tổng −2 nên các đỉnh 2 và 3 không có chi phí tối thiểu hữu hạn. Không có cạnh từ nhóm đó tới 4. Đường duy nhất tới 4 là 1→4 giá 6. Tự chấm 1 điểm cho khả năng tới, 1 cho tổng chu trình và 1 cho kết luận về 4.','Tự luận')
add('floyd',4,'Có đúng các cạnh 1→2, 2→3, 3→2, 3→4 với giá lần lượt 1, −4, 1, 2. Những đỉnh nào là đích từ 1 có chi phí không bị chặn dưới?',['2, 3, 4','Chỉ 2, 3','1, 2, 3, 4','Chỉ 4'],'Xét các đích rời được từ chu trình âm.','Chu trình 2→3→2 có giá −3 và đến được từ 1. Lặp tùy ý rồi dừng ở 2, 3 hoặc đi tiếp tới 4 nên cả ba chi phí không bị chặn dưới. Không có đường quay về 1, d[1][1] vẫn bằng 0.')
add('prim',4,'Tam giác vô hướng 1–2 giá 3, 1–3 giá 4, 2–3 giá 2. Tính tổng trọng số cây đường đi ngắn nhất từ 1 trừ tổng trọng số MST.','2','Hai bài tối ưu các đại lượng khác nhau.','Từ 1, cạnh trực tiếp tới 2 giá 3 và tới 3 giá 4 đều tốt hơn đi vòng. Cây đường ngắn nhất có tổng 7. MST chọn cạnh giá 2 và 3, tổng 5. Hiệu 7 − 5 = 2.')
add('kruskal',4,'Đồ thị hình vuông có bốn cạnh viền cùng giá 1, hai đường chéo cùng giá 2. Có bao nhiêu MST khác nhau nếu phân biệt theo tập cạnh?','4','Một cây cần ba cạnh. Hãy thử loại từng cạnh viền.','Tổng tối thiểu ít nhất 3 vì mỗi cạnh giá từ 1. Bỏ bất kì một trong bốn cạnh viền được cây gồm ba cạnh giá 1 nên đạt 3. Có bốn cách bỏ. Dùng đường chéo khiến tổng ít nhất 4, không tối ưu.')
register('informatics',lessons,questions)
})()
