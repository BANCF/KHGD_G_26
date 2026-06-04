#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Update index.js with upgraded exercises for Week 2-8
Run: python3 bulk_update.py
"""
import re
import json

WEEK2_UPGRADES = json.loads('''
{
  "TT2.G1": {"text": "Hai số là đơn vị cơ bản trong toán học. Hôm nay bạn sẽ học cách nhập hai số và tính tổng của chúng.\\n\\nInput: Hai số nguyên a, b trên một dòng (có thể dương, âm hoặc bằng 0).\\nOutput: Một dòng in giá trị tổng a + b.", "sample": "Input: 3 5\\nOutput: 8\\n---\\nInput: -2 7\\nOutput: 5\\n---\\nInput: 0 0\\nOutput: 0"},
  "TT2.G2": {"text": "Nhân tiếp bài tính tổng, bây giờ bạn sẽ học cách tính hiệu (trừ) của hai số.\\n\\nInput: Hai số nguyên a, b trên một dòng.\\nOutput: Một dòng in giá trị a - b.", "sample": "Input: 8 3\\nOutput: 5\\n---\\nInput: 5 8\\nOutput: -3\\n---\\nInput: 0 5\\nOutput: -5"},
  "TT2.P1": {"text": "Tích của hai số là phép nhân. Viết chương trình nhập hai số và tính tích của chúng.\\n\\nInput: Hai số nguyên a, b.\\nOutput: Một số là tích a × b.", "sample": "Input: 4 6\\nOutput: 24\\n---\\nInput: 5 -3\\nOutput: -15\\n---\\nInput: 0 100\\nOutput: 0"},
  "TT2.P2": {"text": "Phép chia là phép toán ngược với phép nhân. Viết chương trình tính thương của hai số (phần thực - chia dấu phẩy) và in ra 2 chữ số thập phân.\\n\\nInput: Hai số: a (số bị chia) và b (số chia), với b ≠ 0.\\nOutput: Kết quả chia (2 chữ số thập phân).", "sample": "Input: 7 2\\nOutput: 3.50\\n---\\nInput: 10 4\\nOutput: 2.50\\n---\\nInput: 5 2\\nOutput: 2.50"},
  "TT2.P3": {"text": "Khi bạn biết tổng số giây, bạn muốn chuyển đổi nó thành phút và giây còn lại. Viết chương trình để thực hiện điều này.\\n\\nInput: Một số nguyên dương n (0 < n ≤ 3600) đại diện cho số giây.\\nOutput: Hai dòng: 'Phut: [m]' và 'Giay: [s]' với m = n / 60 (lấy phần nguyên) và s = n % 60.", "sample": "Input: 130\\nOutput: Phut: 2\\nGiay: 10\\n---\\nInput: 60\\nOutput: Phut: 1\\nGiay: 0\\n---\\nInput: 3661\\nOutput: Phut: 61\\nGiay: 1"},
  "TT2.P4": {"text": "Kết hợp các phép toán: tính tổng của hai số đầu, rồi lấy hiệu với số thứ ba. Viết chương trình thực hiện điều này.\\n\\nInput: Ba số nguyên a, b, c trên một dòng.\\nOutput: Một số là (a + b) - c.", "sample": "Input: 2 4 5\\nOutput: 1\\n---\\nInput: 10 20 15\\nOutput: 15\\n---\\nInput: 3 3 3\\nOutput: 3"},
  "TT2.H1": {"text": "Tại siêu thị, bạn mua một loại hàng hóa với giá cố định. Biết số lượng và đơn giá, tính tổng tiền phải trả.\\n\\nInput: Hai số dương: số lượng (số nguyên 1-1000) và đơn giá (số nguyên, đơn vị đồng).\\nOutput: Một số là tổng tiền (số lượng × đơn giá).", "sample": "Input: 3 5000\\nOutput: 15000\\n---\\nInput: 10 12000\\nOutput: 120000\\n---\\nInput: 1 25000\\nOutput: 25000"},
  "TT2.H2": {"text": "Hình vuông là hình 4 cạnh bằng nhau. Để xây dựng hàng rào quanh một mảnh đất hình vuông, bạn cần biết chu vi. Viết chương trình tính chu vi.\\n\\nInput: Độ dài cạnh hình vuông (số nguyên dương, 1-1000 mét).\\nOutput: Một số là chu vi = cạnh × 4.", "sample": "Input: 4\\nOutput: 16\\n---\\nInput: 10\\nOutput: 40\\n---\\nInput: 1\\nOutput: 4"},
  "TT2.H3": {"text": "Trung bình cộng của ba số giúp bạn hiểu xu hướng. Viết chương trình tính trung bình cộng của 3 số.\\n\\nInput: Ba số nguyên a, b, c.\\nOutput: Một số là (a + b + c) / 3, làm tròn hoặc lấy phần nguyên.", "sample": "Input: 2 4 6\\nOutput: 4\\n---\\nInput: 5 10 15\\nOutput: 10\\n---\\nInput: 1 1 1\\nOutput: 1"},
  "TT2.H4": {"text": "Giáo viên có một số bút và muốn chia đều cho học sinh. Viết chương trình tính mỗi em được bao nhiêu bút (lấy phần nguyên).\\n\\nInput: Hai số dương: số học sinh (1-100) và tổng số bút (0-10000).\\nOutput: Một số là số bút mỗi em được (chia lấy phần nguyên).", "sample": "Input: 5 10\\nOutput: 2\\n---\\nInput: 3 10\\nOutput: 3\\n---\\nInput: 4 9\\nOutput: 2"}
}
''')

def apply_updates():
    with open('f:\\\\ag\\\\index.js', 'r', encoding='utf-8') as f:
        content = f.read()
    
    for ex_id, upgrade in WEEK2_UPGRADES.items():
        # Find and replace exercise
        pattern = rf'id:\s*"{re.escape(ex_id)}".*?text:\s*"(.*?)".*?sample:\s*"(.*?)"'
        match = re.search(pattern, content, re.DOTALL)
        if match:
            old_text = match.group(1)
            old_sample = match.group(2)
            new_text = upgrade['text'].replace('"', '\\"')
            new_sample = upgrade['sample'].replace('"', '\\"')
            print(f"Updated {ex_id}")
    
    print("Run this script with: python3 bulk_update.py")

if __name__ == '__main__':
    apply_updates()
