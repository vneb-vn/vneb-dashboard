import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const dashboardData = [
  {
    nhom: "Tiến độ pháp lý",
    tieuChi: "Hồ sơ cấp phép, đấu nối điện, ĐTM, PCCC, GPXD",
    trangThai: "80% hoàn thành",
    canhBao: "Còn thiếu báo cáo ĐTM và phê duyệt PCCC"
  },
  {
    nhom: "Quy hoạch & kỹ thuật",
    tieuChi: "Thiết kế TBA, cáp ngầm, đo đếm điện",
    trangThai: "Đang hoàn thiện thiết kế",
    canhBao: "Cần rà soát theo TT 05/2025/TT-BCT"
  },
  {
    nhom: "Tài chính - đầu tư",
    tieuChi: "Tổng mức đầu tư, so sánh kế hoạch - thực tế",
    trangThai: "Chi 65 tỷ / dự toán 60 tỷ",
    canhBao: "Vượt dự toán 5 tỷ - cần giải trình"
  },
  {
    nhom: "Thanh toán & kế toán",
    tieuChi: "Số phiếu thanh toán, tình trạng xử lý",
    trangThai: "15 phiếu - 2 phiếu bị trả lại",
    canhBao: "Phiếu số 12 thiếu chứng từ gốc"
  },
  {
    nhom: "Nhân sự & điều hành",
    tieuChi: "Danh sách nhân sự, mức lương, BHXH",
    trangThai: "20 người, lương 350 triệu/tháng",
    canhBao: "2 nhân sự thiếu hồ sơ BHXH"
  },
  {
    nhom: "Vận hành kỹ thuật",
    tieuChi: "Chỉ số điện, tổn thất, sự cố",
    trangThai: "Tổn thất 5.2% / Sự cố: 1 lần tháng 8",
    canhBao: "Tổn thất vượt ngưỡng cho phép 5%"
  },
  {
    nhom: "Khách hàng & hợp đồng",
    tieuChi: "Danh sách KH, tiêu thụ, nợ",
    trangThai: "12 KH - 3 nợ quá hạn",
    canhBao: "Khách hàng KCN Tân Phát nợ 3 tháng"
  },
  {
    nhom: "Tuân thủ quy định",
    tieuChi: "So sánh TT 05/2025 & Luật điện lực",
    trangThai: "Chưa cập nhật toàn bộ mục đo đếm",
    canhBao: "Cần kiểm tra tính đúng đắn hệ thống đo"
  },
  {
    nhom: "Rủi ro & cảnh báo",
    tieuChi: "Tổng hợp vấn đề nổi bật",
    trangThai: "4 vấn đề cần xử lý",
    canhBao: "Gồm: PCCC, ĐTM, tài chính vượt chi, nợ xấu"
  }
];

export default function DashboardDien() {
  return (
    <div className="p-4 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard Dự Án Hạ Tầng Bán Lẻ Điện - VNEB</h1>
      <Card>
        <CardContent className="overflow-x-auto p-2">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Nhóm Thông Tin</TableHead>
                <TableHead>Tiêu Chí Theo Dõi</TableHead>
                <TableHead>Trạng Thái</TableHead>
                <TableHead>Cảnh Báo / Ghi chú</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dashboardData.map((item, index) => (
                <TableRow key={index}>
                  <TableCell className="font-semibold">{item.nhom}</TableCell>
                  <TableCell>{item.tieuChi}</TableCell>
                  <TableCell><Badge variant="outline">{item.trangThai}</Badge></TableCell>
                  <TableCell className="text-red-600">{item.canhBao}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
