#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Apply exercise upgrades to index.js
Reads current index.js, replaces exercise text and samples, writes to index_upgraded.js
"""

import json
import re

# Week 1-8 comprehensive upgrades
ALL_UPGRADES = {
    # ===== WEEK 1 =====
    "TT1.G1": {"text": "Mọi lập trình viên đều bắt đầu bằng một chương trình in ra 'Hello, World!' — hãy làm điều này để khởi đầu hành trình của bạn.\n\nInput: Không có.\nOutput: Một dòng chữ 'Hello, World!'.", "sample": "Output: Hello, World!"},
    "TT1.G2": {"text": "Viết chương trình gọi tên của bạn bằng cách nhập tên (không chứa số) và in ra lời chào thân thiện.\n\nInput: Một chuỗi tên (độ dài 1–20 ký tự).\nOutput: Lời chào 'Xin chào [tên]!' (thay thế [tên] bằng tên nhập vào).", "sample": "Input: An\nOutput: Xin chào An!\n---\nInput: Minh\nOutput: Xin chào Minh!"},
    "TT1.P1": {"text": "Hôm nay là ngày tuyển sinh, giáo viên cần lập danh sách học sinh gồm họ tên, tuổi và lớp. Viết chương trình nhập ba thông tin này và in ra theo định dạng chuẩn.\n\nInput: Ba dữ liệu trên một dòng: họ tên (chuỗi), tuổi (số nguyên 6–12), lớp (chuỗi như '6A').\nOutput: Ba dòng với định dạng cụ thể (xem sample).", "sample": "Input: Minh 11 6A\nOutput: Ho ten: Minh\nTuoi: 11\nLop: 6A\n---\nInput: Lan 6 5C\nOutput: Ho ten: Lan\nTuoi: 6\nLop: 5C"},
    "TT1.P2": {"text": "Một thửa ruộng hình chữ nhật có chiều dài và chiều rộng cho trước. Nông dân cần biết chu vi để xây hàng rào, và diện tích để tính lượng phân cần dùng. Viết chương trình giúp nông dân tính toán.\n\nInput: Hai số nguyên dương d, r (1 ≤ d, r ≤ 100), lần lượt là chiều dài và chiều rộng (mét).\nOutput: Hai dòng: 'Chu vi: [kết quả]' và 'Dien tich: [kết quả]'.", "sample": "Input: 5 3\nOutput: Chu vi: 16\nDien tich: 15\n---\nInput: 10 10\nOutput: Chu vi: 40\nDien tich: 100"},
    "TT1.P3": {"text": "Nhân viên quỹ có ba loại tờ tiền: 10,000 đ, 5,000 đ và 1,000 đ. Khi khách hàng đưa số lượng tờ mỗi loại, nhân viên cần tính tổng số tiền. Viết chương trình giúp nhân viên.\n\nInput: Ba số nguyên không âm a, b, c (0 ≤ a, b, c ≤ 1000): số tờ 10k, 5k, 1k.\nOutput: Một số nguyên là tổng tiền (đơn vị đồng).", "sample": "Input: 2 3 5\nOutput: 40000\n---\nInput: 0 0 0\nOutput: 0\n---\nInput: 1 1 1\nOutput: 16000"},
    "TT1.H1": {"text": "Em muốn tạo một thẻ giới thiệu bạn bè đẹp và có tổ chức. Viết chương trình nhập thông tin gồm tên, tuổi, lớp, sở thích của một bạn, rồi in ra dạng thẻ (có viền).\n\nInput: Bốn thông tin trên một dòng (cách nhau bằng space): tên, tuổi, lớp, sở thích.\nOutput: Một thẻ giới thiệu với viền và nội dung được định dạng đẹp (xem sample).", "sample": "Input: Lan 11 6A Nhay_dua\nOutput: === THE GIOI THIEU ===\nTen: Lan\nTuoi: 11\nLop: 6A\nSo thich: Nhay_dua\n====================\n---\nInput: Minh 10 5C Doc_sach\nOutput: === THE GIOI THIEU ===\nTen: Minh\nTuoi: 10\nLop: 5C\nSo thich: Doc_sach\n===================="},
    "TT1.H2": {"text": "Trong C++, có hai cách để xuống dòng: endl và \\n. Viết chương trình thử cả hai để quan sát sự khác nhau (endl xóa bộ đệm, \\n không). Đây là bài tùy chọn để những học sinh tò mò hiểu sâu hơn.\n\nInput: Không có (hoặc nhập 1 chuỗi tùy ý).\nOutput: In ra các dòng chữ sử dụng cả endl và \\n, quan sát khoảng trắng/thời gian xuất hiện.", "sample": "Thử nghiệm với cout << 'A' << endl << 'B'; và cout << 'A' << '\\\\n' << 'B';"},
    "TT1.H3": {"text": "Gia đình đi ăn phở và muốn tính tổng tiền. Giá một bát phở là cố định, họ gọi vài bát, cộng thêm tiền tip. Viết chương trình tính tổng tiền cần thanh toán.\n\nInput: Ba số nguyên dương trên một dòng: giá 1 bát (đồng), số bát, tiền tip (đồng). (1 ≤ giá ≤ 100,000; 1 ≤ số bát ≤ 10; 0 ≤ tip ≤ 50,000)\nOutput: Một dòng 'Tong: [tổng tiền]'.", "sample": "Input: 30000 2 5000\nOutput: Tong: 65000\n---\nInput: 50000 1 0\nOutput: Tong: 50000\n---\nInput: 25000 3 10000\nOutput: Tong: 85000"},
    "TA1.G1": {"text": "Every programmer starts with 'Hello, World!' — a simple but exciting first step! Write a program to print it out.\n\nInput: None.\nOutput: One line of text 'Hello, World!'.", "sample": "Output: Hello, World!"},
    "TA1.G2": {"text": "Write a program that greets your friend by name! Ask for their name as input, then print a friendly greeting in English.\n\nInput: A friend's name (a string, no numbers, up to 20 characters).\nOutput: A greeting message: 'Hello, [name]!'.", "sample": "Input: An\nOutput: Hello, An!\n---\nInput: Sarah\nOutput: Hello, Sarah!"},
    "TA1.P1": {"text": "At the first day of class, the teacher asks students to introduce themselves with their name and favorite subject. Write a program to read both inputs and print a proper introduction sentence.\n\nInput: Two strings separated by space: name and favorite_subject (no special characters).\nOutput: One line: 'My name is [name]. I love [subject].'.", "sample": "Input: Ben Math\nOutput: My name is Ben. I love Math.\n---\nInput: Lisa Science\nOutput: My name is Lisa. I love Science."},
    "TA1.P2": {"text": "Design a beautiful personal information card for a student. Read name, age, and city from input, then display them in a card format with nice labels.\n\nInput: Three pieces of information: name (string), age (integer 6–20), city (string).\nOutput: Three lines with format: 'Name: [name]', 'Age: [age]', 'City: [city]'.", "sample": "Input: Mia 11 Hanoi\nOutput: Name: Mia\nAge: 11\nCity: Hanoi\n---\nInput: John 9 Tokyo\nOutput: Name: John\nAge: 9\nCity: Tokyo"},
    "TA1.P3": {"text": "Make a simple greeting program that displays a friend's name with a cheerful emoji! This exercise teaches string concatenation and fun output formatting.\n\nInput: A friend's name (string).\nOutput: One line: 'Hello, [name] 😊' (with the emoji).", "sample": "Input: Lan\nOutput: Hello, Lan 😊\n---\nInput: Tom\nOutput: Hello, Tom 😊"},
    "TA1.P4": {"text": "Create a program that generates a Yes/No question automatically. Read a verb (action word), then construct a grammatically correct question starting with 'Do you...'\n\nInput: A verb in base form (string, up to 20 characters, e.g., 'like', 'play', 'read').\nOutput: One line: 'Do you [verb] [object]?' (add a reasonable object).", "sample": "Input: like\nOutput: Do you like reading?\n---\nInput: play\nOutput: Do you play sports?\n---\nInput: eat\nOutput: Do you eat pizza?"},
    "TA1.P5": {"text": "Write a program that gives a time-appropriate greeting! Read a friend's name and the time of day (morning or afternoon), then print a proper greeting.\n\nInput: Name (string) and time period (either 'morning' or 'afternoon').\nOutput: One line: 'Good [morning/afternoon], [name]!'.", "sample": "Input: An morning\nOutput: Good morning, An!\n---\nInput: Lisa afternoon\nOutput: Good afternoon, Lisa!"},
    "TA1.H1": {"text": "Your best friend is away, and you want to send them a quick message! Write a program that reads a friend's name and prints a simple greeting. This helps you practice basic input/output in English.\n\nInput: A friend's name (string, no numbers).\nOutput: One line: 'Hello [name]!' with a capital letter at the start.", "sample": "Input: Lan\nOutput: Hello Lan!\n---\nInput: Tom\nOutput: Hello Tom!"},
    "TA1.H2": {"text": "At a restaurant, you see menu items with prices. Write a program to practice concatenating strings: read a food name and its price, then create a complete sentence describing what you like.\n\nInput: A food name (string, e.g., 'pizza') and a price in VND (integer).\nOutput: One line: 'I like [food] for [price] VND.'.", "sample": "Input: pizza 50000\nOutput: I like pizza for 50000 VND.\n---\nInput: pho 30000\nOutput: I like pho for 30000 VND."},
    "TA1.H3": {"text": "Create a profile for a student using Python! Read name, age, and city, then display them in a concise profile format separated by pipes (|). This teaches string manipulation and formatting.\n\nInput: Name, age (integer 6–20), city (three separate inputs on one line).\nOutput: One line: 'Name: [name] | Age: [age] | City: [city]'.", "sample": "Input: Minh 11 Hanoi\nOutput: Name: Minh | Age: 11 | City: Hanoi\n---\nInput: Emma 9 Singapore\nOutput: Name: Emma | Age: 9 | City: Singapore"},
    "TA1.H4": {"text": "Imagine you are a sentence builder! Read three words from the user (subject, verb, object), then construct a grammatically correct English sentence. This teaches word ordering and basic grammar.\n\nInput: Three words (each is a string, no numbers): subject (e.g., 'I'), verb (e.g., 'play'), object (e.g., 'soccer').\nOutput: One sentence: '[subject] [verb] [object].' (all lowercase, end with period).", "sample": "Input: I play soccer\nOutput: I play soccer.\n---\nInput: She reads books\nOutput: She reads books."},
    "TA1.H5": {"text": "Sometimes we need to understand how to access individual characters in a string! Write a program that reads a word and prints only the last character. This teaches string indexing.\n\nInput: An English word (string, 1–20 characters).\nOutput: One line with just the last character of the word.", "sample": "Input: hello\nOutput: o\n---\nInput: Python\nOutput: n\n---\nInput: a\nOutput: a"},
}

def apply_upgrades():
    """Apply upgrades from ALL_UPGRADES to index.js"""
    with open('f:\\ag\\index.js', 'r', encoding='utf-8') as f:
        content = f.read()
    
    # For each upgrade, find and replace the exercise text and sample
    for exercise_id, upgrade in ALL_UPGRADES.items():
        # Build regex pattern to find this exercise block
        pattern = rf'id:\s*"{exercise_id}"[^}}]*?text:\s*"([^"]*?)"[^}}]*?sample:\s*"([^"]*?)"'
        
        # Find current values
        match = re.search(pattern, content, re.DOTALL)
        if match:
            old_text = match.group(1)
            old_sample = match.group(2)
            
            new_text = upgrade["text"].replace('"', r'\"')
            new_sample = upgrade["sample"].replace('"', r'\"')
            
            # Replace with new values
            old_block = f'id: "{exercise_id}"' + match.group(0)[len(f'id: "{exercise_id}"'):]
            new_block = old_block.replace(f'text: "{old_text}"', f'text: "{new_text}"')
            new_block = new_block.replace(f'sample: "{old_sample}"', f'sample: "{new_sample}"')
            
            content = content.replace(old_block, new_block)
            print(f"✓ Updated {exercise_id}")
        else:
            print(f"✗ NOT FOUND: {exercise_id}")
    
    # Write upgraded content
    with open('f:\\ag\\index_upgraded.js', 'w', encoding='utf-8') as f:
        f.write(content)
    
    print("\n✓ Written to index_upgraded.js")

if __name__ == '__main__':
    apply_upgrades()
