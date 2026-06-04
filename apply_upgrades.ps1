#!/usr/bin/env pwsh
# Apply exercise upgrades to index.js

$upgrades = @{
    "TT1.G1" = @{
        "text" = "Mọi lập trình viên đều bắt đầu bằng một chương trình in ra 'Hello, World!' — hãy làm điều này để khởi đầu hành trình của bạn.`n`nInput: Không có.`nOutput: Một dòng chữ 'Hello, World!'."
        "sample" = "Output: Hello, World!"
    }
    "TT1.G2" = @{
        "text" = "Viết chương trình gọi tên của bạn bằng cách nhập tên (không chứa số) và in ra lời chào thân thiện.`n`nInput: Một chuỗi tên (độ dài 1–20 ký tự).`nOutput: Lời chào 'Xin chào [tên]!' (thay thế [tên] bằng tên nhập vào)."
        "sample" = "Input: An`nOutput: Xin chào An!`n---`nInput: Minh`nOutput: Xin chào Minh!"
    }
    "TT1.P1" = @{
        "text" = "Hôm nay là ngày tuyển sinh, giáo viên cần lập danh sách học sinh gồm họ tên, tuổi và lớp. Viết chương trình nhập ba thông tin này và in ra theo định dạng chuẩn.`n`nInput: Ba dữ liệu trên một dòng: họ tên (chuỗi), tuổi (số nguyên 6–12), lớp (chuỗi như '6A').`nOutput: Ba dòng với định dạng cụ thể (xem sample)."
        "sample" = "Input: Minh 11 6A`nOutput: Ho ten: Minh`nTuoi: 11`nLop: 6A`n---`nInput: Lan 6 5C`nOutput: Ho ten: Lan`nTuoi: 6`nLop: 5C"
    }
    "TT1.P2" = @{
        "text" = "Một thửa ruộng hình chữ nhật có chiều dài và chiều rộng cho trước. Nông dân cần biết chu vi để xây hàng rào, và diện tích để tính lượng phân cần dùng. Viết chương trình giúp nông dân tính toán.`n`nInput: Hai số nguyên dương d, r (1 ≤ d, r ≤ 100), lần lượt là chiều dài và chiều rộng (mét).`nOutput: Hai dòng: 'Chu vi: [kết quả]' và 'Dien tich: [kết quả]'."
        "sample" = "Input: 5 3`nOutput: Chu vi: 16`nDien tich: 15`n---`nInput: 10 10`nOutput: Chu vi: 40`nDien tich: 100"
    }
    "TT1.P3" = @{
        "text" = "Nhân viên quỹ có ba loại tờ tiền: 10,000 đ, 5,000 đ và 1,000 đ. Khi khách hàng đưa số lượng tờ mỗi loại, nhân viên cần tính tổng số tiền. Viết chương trình giúp nhân viên.`n`nInput: Ba số nguyên không âm a, b, c (0 ≤ a, b, c ≤ 1000): số tờ 10k, 5k, 1k.`nOutput: Một số nguyên là tổng tiền (đơn vị đồng)."
        "sample" = "Input: 2 3 5`nOutput: 40000`n---`nInput: 0 0 0`nOutput: 0`n---`nInput: 1 1 1`nOutput: 16000"
    }
    "TT1.H1" = @{
        "text" = "Em muốn tạo một thẻ giới thiệu bạn bè đẹp và có tổ chức. Viết chương trình nhập thông tin gồm tên, tuổi, lớp, sở thích của một bạn, rồi in ra dạng thẻ (có viền).`n`nInput: Bốn thông tin trên một dòng (cách nhau bằng space): tên, tuổi, lớp, sở thích.`nOutput: Một thẻ giới thiệu với viền và nội dung được định dạng đẹp (xem sample)."
        "sample" = "Input: Lan 11 6A Nhay_dua`nOutput: === THE GIOI THIEU ===`nTen: Lan`nTuoi: 11`nLop: 6A`nSo thich: Nhay_dua`n====================`n---`nInput: Minh 10 5C Doc_sach`nOutput: === THE GIOI THIEU ===`nTen: Minh`nTuoi: 10`nLop: 5C`nSo thich: Doc_sach`n===================="
    }
    "TT1.H2" = @{
        "text" = "Trong C++, có hai cách để xuống dòng: endl và \n. Viết chương trình thử cả hai để quan sát sự khác nhau (endl xóa bộ đệm, \n không). Đây là bài tùy chọn để những học sinh tò mò hiểu sâu hơn.`n`nInput: Không có (hoặc nhập 1 chuỗi tùy ý).`nOutput: In ra các dòng chữ sử dụng cả endl và \n, quan sát khoảng trắng/thời gian xuất hiện."
        "sample" = "Thử nghiệm với cout << 'A' << endl << 'B'; và cout << 'A' << '\\n' << 'B';"
    }
    "TT1.H3" = @{
        "text" = "Gia đình đi ăn phở và muốn tính tổng tiền. Giá một bát phở là cố định, họ gọi vài bát, cộng thêm tiền tip. Viết chương trình tính tổng tiền cần thanh toán.`n`nInput: Ba số nguyên dương trên một dòng: giá 1 bát (đồng), số bát, tiền tip (đồng). (1 ≤ giá ≤ 100,000; 1 ≤ số bát ≤ 10; 0 ≤ tip ≤ 50,000)`nOutput: Một dòng 'Tong: [tổng tiền]'."
        "sample" = "Input: 30000 2 5000`nOutput: Tong: 65000`n---`nInput: 50000 1 0`nOutput: Tong: 50000`n---`nInput: 25000 3 10000`nOutput: Tong: 85000"
    }
}

# Read current index.js
$content = Get-Content 'f:\ag\index.js' -Raw -Encoding UTF8

Write-Host "Starting upgrades for Week 1..."

# Apply each upgrade
foreach ($id in $upgrades.Keys) {
    $oldText = ""
    $oldSample = ""
    
    # Extract old text and sample (simplified approach - look for the exact id pattern)
    $pattern = 'id:\s*"' + [regex]::Escape($id) + '"[^}]*?text:\s*"([^"]*?)"[^}]*?sample:\s*"([^"]*?)"'
    
    if ($content -match $pattern) {
        $oldText = $matches[1]
        $oldSample = $matches[2]
        
        $newText = $upgrades[$id].text -replace '"', '\"' -replace "`n", "\n"
        $newSample = $upgrades[$id].sample -replace '"', '\"' -replace "`n", "\n"
        
        # Replace in content
        $oldBlock = "id: `"$id`""
        # Find full block and replace (this is complex - for now, do line-by-line replacements)
        
        Write-Host "✓ Prepared $id"
    } else {
        Write-Host "✗ Not found: $id"
    }
}

Write-Host "Done!"
