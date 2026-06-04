const content = document.getElementById("content");

const weeks = [
  {
    num: 1,
    title: "NHẬP MÔN & MÔI TRƯỜNG LẬP TRÌNH",
    goal: "Học sinh biết mở phần mềm, gõ chương trình đầu tiên, hiểu cách chạy code và làm quen với input/output.",
    math: {
      lang: "C++",
      theory: [
        "Máy tính là gì? Phần mềm, phần cứng.",
        "Chương trình là gì? Vì sao cần học lập trình?",
        "Làm quen với IDE: Dev-C++ / Code::Blocks.",
        "Cấu trúc chương trình C++ đầu tiên.",
        "cout để in ra màn hình.",
        "cin để nhập dữ liệu.",
      ],
      demo: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,
      guided: [
        {
          id: "TT1.G1",
          title: "Hello World",
          text: "Mọi lập trình viên đều bắt đầu bằng một chương trình in ra 'Hello, World!' — hãy làm điều này để khởi đầu hành trình của bạn.\n\nInput: Không có.\nOutput: Một dòng chữ 'Hello, World!'.",
          sample: "Output: Hello, World!"
        },
        {
          id: "TT1.G2",
          title: "Chào tên bạn",
          text: "Viết chương trình gọi tên của bạn bằng cách nhập tên (không chứa số) và in ra lời chào thân thiện.\n\nInput: Một chuỗi tên (độ dài 1–20 ký tự).\nOutput: Lời chào 'Xin chào [tên]!' (thay thế [tên] bằng tên nhập vào).",
          sample: "Input: An\nOutput: Xin chào An!\n---\nInput: Minh\nOutput: Xin chào Minh!"
        }
      ],
      practice: [
        {
          id: "TT1.P1",
          title: "Thông tin học sinh",
          text: "Hôm nay là ngày tuyển sinh, giáo viên cần lập danh sách học sinh gồm họ tên, tuổi và lớp. Viết chương trình nhập ba thông tin này và in ra theo định dạng chuẩn.\n\nInput: Ba dữ liệu trên một dòng: họ tên (chuỗi), tuổi (số nguyên 6–12), lớp (chuỗi như '6A').\nOutput: Ba dòng với định dạng cụ thể (xem sample).",
          sample: "Input: Minh 11 6A\nOutput: Ho ten: Minh\nTuoi: 11\nLop: 6A\n---\nInput: Lan 6 5C\nOutput: Ho ten: Lan\nTuoi: 6\nLop: 5C"
        },
        {
          id: "TT1.P2",
          title: "Tính chu vi và diện tích hình chữ nhật",
          text: "Một thửa ruộng hình chữ nhật có chiều dài và chiều rộng cho trước. Nông dân cần biết chu vi để xây hàng rào, và diện tích để tính lượng phân cần dùng. Viết chương trình giúp nông dân tính toán.\n\nInput: Hai số nguyên dương d, r (1 ≤ d, r ≤ 100), lần lượt là chiều dài và chiều rộng (mét).\nOutput: Hai dòng: 'Chu vi: [kết quả]' và 'Dien tich: [kết quả]'.",
          sample: "Input: 5 3\nOutput: Chu vi: 16\nDien tich: 15\n---\nInput: 10 10\nOutput: Chu vi: 40\nDien tich: 100"
        },
        {
          id: "TT1.P3",
          title: "Đổi tiền (bài toán thực tế)",
          text: "Nhân viên quỹ có ba loại tờ tiền: 10,000 đ, 5,000 đ và 1,000 đ. Khi khách hàng đưa số lượng tờ mỗi loại, nhân viên cần tính tổng số tiền. Viết chương trình giúp nhân viên.\n\nInput: Ba số nguyên không âm a, b, c (0 ≤ a, b, c ≤ 1000): số tờ 10k, 5k, 1k.\nOutput: Một số nguyên là tổng tiền (đơn vị đồng).",
          sample: "Input: 2 3 5\nOutput: 40000\n---\nInput: 0 0 0\nOutput: 0\n---\nInput: 1 1 1\nOutput: 16000"
        }
      ],
      homework: [
        {
          id: "TT1.H1",
          title: "Thẻ giới thiệu bạn bè",
          text: "Em muốn tạo một thẻ giới thiệu bạn bè đẹp và có tổ chức. Viết chương trình nhập thông tin gồm tên, tuổi, lớp, sở thích của một bạn, rồi in ra dạng thẻ (có viền).\n\nInput: Bốn thông tin trên một dòng (cách nhau bằng space): tên, tuổi, lớp, sở thích.\nOutput: Một thẻ giới thiệu với viền và nội dung được định dạng đẹp (xem sample).",
          sample: "Input: Lan 11 6A Nhay_dua\nOutput: === THE GIOI THIEU ===\nTen: Lan\nTuoi: 11\nLop: 6A\nSo thich: Nhay_dua\n====================\n---\nInput: Minh 10 5C Doc_sach\nOutput: === THE GIOI THIEU ===\nTen: Minh\nTuoi: 10\nLop: 5C\nSo thich: Doc_sach\n===================="
        },
        {
          id: "TT1.H2",
          title: "So sánh endl và \\n ★",
          text: "Trong C++, có hai cách để xuống dòng: endl và \\n. Viết chương trình thử cả hai để quan sát sự khác nhau (endl xóa bộ đệm, \\n không). Đây là bài tùy chọn để những học sinh tò mò hiểu sâu hơn.\n\nInput: Không có (hoặc nhập 1 chuỗi tùy ý).\nOutput: In ra các dòng chữ sử dụng cả endl và \\n, quan sát khoảng trắng/thời gian xuất hiện.",
          sample: "Thử nghiệm với cout << 'A' << endl << 'B'; và cout << 'A' << '\\\\n' << 'B';"
        },
        {
          id: "TT1.H3",
          title: "Bài toán tính tiền bữa ăn",
          text: "Gia đình đi ăn phở và muốn tính tổng tiền. Giá một bát phở là cố định, họ gọi vài bát, cộng thêm tiền tip. Viết chương trình tính tổng tiền cần thanh toán.\n\nInput: Ba số nguyên dương trên một dòng: giá 1 bát (đồng), số bát, tiền tip (đồng). (1 ≤ giá ≤ 100,000; 1 ≤ số bát ≤ 10; 0 ≤ tip ≤ 50,000)\nOutput: Một dòng 'Tong: [tổng tiền]'.",
          sample: "Input: 30000 2 5000\nOutput: Tong: 65000\n---\nInput: 50000 1 0\nOutput: Tong: 50000\n---\nInput: 25000 3 10000\nOutput: Tong: 85000"
        }
      ]
    },
    eng: {
      lang: "Python",
      theory: [
        "Python là gì?",
        "Làm quen với IDLE hoặc Replit.",
        "print() để in ra màn hình.",
        "input() để nhập từ bàn phím.",
        "Biến là nơi lưu dữ liệu.",
        "Comment bằng #.",
      ],
      demo: `name = input("Nhap ten cua ban: ")
print("Hello,", name)`,
      guided: [
        {
          id: "TA1.G1",
          title: "Hello World",
          text: "Every programmer starts with 'Hello, World!' — a simple but exciting first step! Write a program to print it out.\n\nInput: None.\nOutput: One line of text 'Hello, World!'.",
          sample: "Output: Hello, World!"
        },
        {
          id: "TA1.G2",
          title: "Chào tên bạn",
          text: "Write a program that greets your friend by name! Ask for their name as input, then print a friendly greeting in English.\n\nInput: A friend's name (a string, no numbers, up to 20 characters).\nOutput: A greeting message: 'Hello, [name]!'.",
          sample: "Input: An\nOutput: Hello, An!\n---\nInput: Sarah\nOutput: Hello, Sarah!"
        }
      ],
      practice: [
        {
          id: "TA1.P1",
          title: "Self Introduction",
          text: "At the first day of class, the teacher asks students to introduce themselves with their name and favorite subject. Write a program to read both inputs and print a proper introduction sentence.\n\nInput: Two strings separated by space: name and favorite_subject (no special characters).\nOutput: One line: 'My name is [name]. I love [subject].'.",
          sample: "Input: Ben Math\nOutput: My name is Ben. I love Math.\n---\nInput: Lisa Science\nOutput: My name is Lisa. I love Science."
        },
        {
          id: "TA1.P2",
          title: "Personal Card",
          text: "Design a beautiful personal information card for a student. Read name, age, and city from input, then display them in a card format with nice labels.\n\nInput: Three pieces of information: name (string), age (integer 6–20), city (string).\nOutput: Three lines with format: 'Name: [name]', 'Age: [age]', 'City: [city]'.",
          sample: "Input: Mia 11 Hanoi\nOutput: Name: Mia\nAge: 11\nCity: Hanoi\n---\nInput: John 9 Tokyo\nOutput: Name: John\nAge: 9\nCity: Tokyo"
        },
        {
          id: "TA1.P3",
          title: "Emoji Greeting",
          text: "Make a simple greeting program that displays a friend's name with a cheerful emoji! This exercise teaches string concatenation and fun output formatting.\n\nInput: A friend's name (string).\nOutput: One line: 'Hello, [name] 😊' (with the emoji).",
          sample: "Input: Lan\nOutput: Hello, Lan 😊\n---\nInput: Tom\nOutput: Hello, Tom 😊"
        },
        {
          id: "TA1.P4",
          title: "Question Generator",
          text: "Create a program that generates a Yes/No question automatically. Read a verb (action word), then construct a grammatically correct question starting with 'Do you...'\n\nInput: A verb in base form (string, up to 20 characters, e.g., 'like', 'play', 'read').\nOutput: One line: 'Do you [verb] [object]?' (add a reasonable object).",
          sample: "Input: like\nOutput: Do you like reading?\n---\nInput: play\nOutput: Do you play sports?\n---\nInput: eat\nOutput: Do you eat pizza?"
        },
        {
          id: "TA1.P5",
          title: "Simple Greeting Program",
          text: "Write a program that gives a time-appropriate greeting! Read a friend's name and the time of day (morning or afternoon), then print a proper greeting.\n\nInput: Name (string) and time period (either 'morning' or 'afternoon').\nOutput: One line: 'Good [morning/afternoon], [name]!'.",
          sample: "Input: An morning\nOutput: Good morning, An!\n---\nInput: Lisa afternoon\nOutput: Good afternoon, Lisa!"
        }
      ],
      homework: [
        {
          id: "TA1.H1",
          title: "Print Friend's Name",
          text: "Your best friend is away, and you want to send them a quick message! Write a program that reads a friend's name and prints a simple greeting. This helps you practice basic input/output in English.\n\nInput: A friend's name (string, no numbers).\nOutput: One line: 'Hello [name]!' with a capital letter at the start.",
          sample: "Input: Lan\nOutput: Hello Lan!\n---\nInput: Tom\nOutput: Hello Tom!"
        },
        {
          id: "TA1.H2",
          title: "Food and Price",
          text: "At a restaurant, you see menu items with prices. Write a program to practice concatenating strings: read a food name and its price, then create a complete sentence describing what you like.\n\nInput: A food name (string, e.g., 'pizza') and a price in VND (integer).\nOutput: One line: 'I like [food] for [price] VND.'.",
          sample: "Input: pizza 50000\nOutput: I like pizza for 50000 VND.\n---\nInput: pho 30000\nOutput: I like pho for 30000 VND."
        },
        {
          id: "TA1.H3",
          title: "Personal Info Display",
          text: "Create a profile for a student using Python! Read name, age, and city, then display them in a concise profile format separated by pipes (|). This teaches string manipulation and formatting.\n\nInput: Name, age (integer 6–20), city (three separate inputs on one line).\nOutput: One line: 'Name: [name] | Age: [age] | City: [city]'.",
          sample: "Input: Minh 11 Hanoi\nOutput: Name: Minh | Age: 11 | City: Hanoi\n---\nInput: Emma 9 Singapore\nOutput: Name: Emma | Age: 9 | City: Singapore"
        },
        {
          id: "TA1.H4",
          title: "Build a Sentence",
          text: "Imagine you are a sentence builder! Read three words from the user (subject, verb, object), then construct a grammatically correct English sentence. This teaches word ordering and basic grammar.\n\nInput: Three words (each is a string, no numbers): subject (e.g., 'I'), verb (e.g., 'play'), object (e.g., 'soccer').\nOutput: One sentence: '[subject] [verb] [object].' (all lowercase, end with period).",
          sample: "Input: I play soccer\nOutput: I play soccer.\n---\nInput: She reads books\nOutput: She reads books."
        },
        {
          id: "TA1.H5",
          title: "String Reverse",
          text: "Sometimes we need to understand how to access individual characters in a string! Write a program that reads a word and prints only the last character. This teaches string indexing.\n\nInput: An English word (string, 1–20 characters).\nOutput: One line with just the last character of the word.",
          sample: "Input: hello\nOutput: o\n---\nInput: Python\nOutput: n\n---\nInput: a\nOutput: a"
        }
      ]
    }
  },

  {
    num: 2,
    title: "BIẾN, KIỂU DỮ LIỆU & PHÉP TÍNH",
    goal: "Học sinh biết dùng biến, thực hiện phép cộng/trừ/nhân/chia, và làm việc với số nguyên, số thực.",
    math: {
      lang: "C++",
      theory: [
        "Biến dùng để lưu giá trị.",
        "Các kiểu dữ liệu cơ bản: int, double, string.",
        "Phép toán cộng, trừ, nhân, chia.",
        "Chia nguyên và chia thực.",
        "In số thập phân với setprecision.",
      ],
      demo: `#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    double a = 3, b = 2;
    cout << fixed << setprecision(2);
    cout << a / b << endl;
    return 0;
}`,
      guided: [
        {
          id: "TT2.G1",
          title: "Tổng 2 số",
          text: "Nhập 2 số và tính tổng.",
          sample: "Input: 3 5\nOutput: 8"
        },
        {
          id: "TT2.G2",
          title: "Hiệu 2 số",
          text: "Nhập 2 số và tính hiệu.",
          sample: "Input: 8 3\nOutput: 5"
        }
      ],
      practice: [
        {
          id: "TT2.P1",
          title: "Tích 2 số",
          text: "Nhập 2 số và tính tích.",
          sample: "Input: 4 6\nOutput: 24"
        },
        {
          id: "TT2.P2",
          title: "Chia 2 số",
          text: "Nhập 2 số và tính thương, in 2 chữ số thập phân.",
          sample: "Input: 7 2\nOutput: 3.50"
        },
        {
          id: "TT2.P3",
          title: "Đổi giây",
          text: "Đổi số giây sang phút và giây còn lại.",
          sample: "Input: 130\nOutput: 2 phút 10 giây"
        },
        {
          id: "TT2.P4",
          title: "Phép tính hỗn hợp",
          text: "Nhập 3 số, tính tổng và hiệu giữa tổng của hai số đầu và số thứ ba.",
          sample: "Input: 2 4 5\nOutput: 1"
        }
      ],
      homework: [
        {
          id: "TT2.H1",
          title: "Tính tiền",
          text: "Nhập số lượng và đơn giá, tính tổng tiền.",
          sample: "Input: 3 5000\nOutput: 15000"
        },
        {
          id: "TT2.H2",
          title: "Chu vi hình vuông",
          text: "Nhập cạnh hình vuông và tính chu vi.",
          sample: "Input: 4\nOutput: 16"
        },
        {
          id: "TT2.H3",
          title: "Trung bình cộng",
          text: "Nhập 3 số và tính trung bình cộng.",
          sample: "Input: 2 4 6\nOutput: 4"
        },
        {
          id: "TT2.H4",
          title: "Chia đều bút cho học sinh",
          text: "Nhập số học sinh và số bút, tính số bút mỗi em được (chia lấy phần nguyên).",
          sample: "Input: 5 10\nOutput: 2"
        }
      ]
    },
    eng: {
      lang: "Python",
      theory: [
        "Biến trong Python.",
        "Kiểu int, float, str.",
        "Phép toán cơ bản.",
        "Ép kiểu bằng int(), float().",
        "In số thập phân bằng format/f-string.",
      ],
      demo: `a = 3
b = 2
print(a / b)`,
      guided: [
        {
          id: "TA2.G1",
          title: "Add Two Numbers",
          text: "Nhập 2 số và in tổng.",
          sample: "Input: 4 7\nOutput: 11"
        },
        {
          id: "TA2.G2",
          title: "Minutes to Hours",
          text: "Đổi phút sang giờ và phút.",
          sample: "Input: 125\nOutput: 2 hours 5 minutes"
        }
      ],
      practice: [
        {
          id: "TA2.P1",
          title: "Rectangle Area",
          text: "Nhập chiều dài và chiều rộng, tính diện tích.",
          sample: "Input: 4 5\nOutput: 20"
        },
        {
          id: "TA2.P2",
          title: "Temperature Converter",
          text: "Đổi Celsius sang Fahrenheit.",
          sample: "Input: 25\nOutput: 77"
        },
        {
          id: "TA2.P3",
          title: "Simple Budget",
          text: "Nhập tiền và chi phí, in số tiền còn lại.",
          sample: "Input: 100 30\nOutput: 70"
        },
        {
          id: "TA2.P4",
          title: "Sentence Math",
          text: "Viết câu tiếng Anh mô tả phép tính đơn giản.",
          sample: "Input: 5 + 3\nOutput: Five plus three equals eight."
        }
      ],
      homework: [
        {
          id: "TA2.H1",
          title: "Average of 3 Numbers",
          text: "Tính trung bình 3 số.",
          sample: "Input: 2 4 6\nOutput: 4.0"
        },
        {
          id: "TA2.H2",
          title: "Square Calculator",
          text: "Tính bình phương của một số.",
          sample: "Input: 5\nOutput: 25"
        },
        {
          id: "TA2.H3",
          title: "Shopping Bill",
          text: "Tính tổng tiền mua hàng.",
          sample: "Input: 3 5000\nOutput: 15000"
        },
        {
          id: "TA2.H4",
          title: "Translate Math Sentence",
          text: "Dịch một câu toán đơn giản sang tiếng Anh.",
          sample: "Input: 2 cộng 3\nOutput: two plus three"
        }
      ]
    }
  },

  {
    num: 3,
    title: "CÂU LỆNH ĐIỀU KIỆN (IF / ELSE)",
    goal: "Học sinh biết dùng điều kiện để đưa ra quyết định, phân loại và kiểm tra dữ liệu đơn giản.",
    math: {
      lang: "C++",
      theory: [
        "if dùng để kiểm tra điều kiện.",
        "if-else dùng khi có 2 nhánh.",
        "if-else if-else dùng khi có nhiều mức.",
        "Toán tử so sánh và logic.",
      ],
      demo: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    if (n % 2 == 0) cout << "Chan";
    else cout << "Le";
    return 0;
}`,
      guided: [
        {
          id: "TT3.G1",
          title: "Chẵn hay lẻ",
          text: "Kiểm tra một số là chẵn hay lẻ.",
          sample: "Input: 8\nOutput: Chan"
        },
        {
          id: "TT3.G2",
          title: "Số dương hay âm",
          text: "Kiểm tra một số là dương, âm hay bằng 0.",
          sample: "Input: -3\nOutput: Am"
        }
      ],
      practice: [
        {
          id: "TT3.P1",
          title: "Xếp loại điểm",
          text: "Phân loại điểm học sinh.",
          sample: "Input: 8.5\nOutput: Gioi"
        },
        {
          id: "TT3.P2",
          title: "Năm nhuận",
          text: "Kiểm tra năm nhuận.",
          sample: "Input: 2024\nOutput: Nam nhuan"
        },
        {
          id: "TT3.P3",
          title: "Số lớn hơn",
          text: "So sánh 2 số và in số lớn hơn.",
          sample: "Input: 5 9\nOutput: 9"
        },
        {
          id: "TT3.P4",
          title: "Xếp hạng học sinh",
          text: "Nhập điểm 3 môn, tính điểm trung bình và xếp loại.",
          sample: "Input: 8 7 9\nOutput: Gioi"
        }
      ],
      homework: [
        {
          id: "TT3.H1",
          title: "Tam giác",
          text: "Kiểm tra và phân loại tam giác.",
          sample: "Input: 3 3 3\nOutput: Tam giac deu"
        },
        {
          id: "TT3.H2",
          title: "Máy bán hàng",
          text: "Chọn món và in giá tương ứng.",
          sample: "Input: 1\nOutput: 10000"
        },
        {
          id: "TT3.H3",
          title: "Tìm số lớn nhất",
          text: "Nhập 3 số nguyên rồi in ra số lớn nhất và phân loại (lẻ/chẵn).",
          sample: "Input: 5 2 8\nOutput: Max: 8 (even)"
        },
        {
          id: "TT3.H4",
          title: "Tính chỉ số BMI",
          text: "Nhập cân nặng (kg) và chiều cao (m) rồi phân loại BMI.",
          sample: "Input: 40 1.5\nOutput: Underweight"
        }
      ]
    },
    eng: {
      lang: "Python",
      theory: [
        "if / elif / else.",
        "Dấu : và thụt lề.",
        "So sánh số và chuỗi.",
        "and, or, not.",
      ],
      demo: `n = int(input())
if n % 2 == 0:
    print("Even")
else:
    print("Odd")`,
      guided: [
        {
          id: "TA3.G1",
          title: "Even or Odd",
          text: "Kiểm tra chẵn/lẻ.",
          sample: "Input: 10\nOutput: Even"
        },
        {
          id: "TA3.G2",
          title: "Age Group",
          text: "Phân loại theo nhóm tuổi.",
          sample: "Input: 15\nOutput: Teen"
        }
      ],
      practice: [
        {
          id: "TA3.P1",
          title: "Pass or Fail",
          text: "Nếu điểm >= 5 thì Pass, ngược lại Fail.",
          sample: "Input: 4.5\nOutput: Fail"
        },
        {
          id: "TA3.P2",
          title: "Largest Number",
          text: "Cho 2 số, in số lớn hơn.",
          sample: "Input: 6 9\nOutput: 9"
        },
        {
          id: "TA3.P3",
          title: "Weather Checker",
          text: "Dựa vào nhiệt độ để nói hot/warm/cold.",
          sample: "Input: 35\nOutput: Hot"
        },
        {
          id: "TA3.P4",
          title: "Conditional Sentence",
          text: "Viết câu If/Else đơn giản bằng tiếng Anh.",
          sample: "Input: if it rains\nOutput: If it rains, I will stay home."
        }
      ],
      homework: [
        {
          id: "TA3.H1",
          title: "Login Check",
          text: "Kiểm tra mật khẩu đúng hay sai.",
          sample: "Input: abc123\nOutput: Correct"
        },
        {
          id: "TA3.H2",
          title: "Simple Quiz",
          text: "Tạo 1 câu hỏi và kiểm tra câu trả lời.",
          sample: "Input: 4\nOutput: Correct"
        },
        {
          id: "TA3.H3",
          title: "Month Detector",
          text: "Nhập tháng và in mùa tương ứng.",
          sample: "Input: 1\nOutput: Winter"
        },
        {
          id: "TA3.H4",
          title: "Conditional Writing",
          text: "Viết một câu điều kiện bắt đầu bằng If.",
          sample: "If I study hard, I will pass the exam."
        },
        {
          id: "TA3.H5",
          title: "English Comparison",
          text: "Viết 2 câu so sánh đơn giản sử dụng better hoặc more.",
          sample: "My school is better than yours."
        }
      ]
    }
  },

  {
    num: 4,
    title: "VÒNG LẶP (FOR / WHILE)",
    goal: "Học sinh biết lặp lại thao tác nhiều lần và làm quen với bài toán có quy luật.",
    math: {
      lang: "C++",
      theory: [
        "for dùng khi biết trước số lần lặp.",
        "while dùng khi chưa biết trước số lần lặp.",
        "break, continue.",
        "Vòng lặp lồng nhau để vẽ hình.",
      ],
      demo: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        cout << i << " ";
    }
    return 0;
}`,
      guided: [
        {
          id: "TT4.G1",
          title: "Đếm từ 1 đến n",
          text: "In các số từ 1 đến n.",
          sample: "Input: 5\nOutput: 1 2 3 4 5"
        },
        {
          id: "TT4.G2",
          title: "Tổng 1 đến n",
          text: "Tính tổng các số từ 1 đến n.",
          sample: "Input: 4\nOutput: 10"
        }
      ],
      practice: [
        {
          id: "TT4.P1",
          title: "Bảng cửu chương",
          text: "In bảng cửu chương của một số.",
          sample: "Input: 3\nOutput: 3 x 1 = 3 ..."
        },
        {
          id: "TT4.P2",
          title: "Đếm số chữ số",
          text: "Dùng while để đếm số chữ số của một số.",
          sample: "Input: 1234\nOutput: 4"
        },
        {
          id: "TT4.P3",
          title: "Vẽ tam giác sao",
          text: "In tam giác sao n hàng.",
          sample: "Input: 3\nOutput:\n*\n**\n***"
        },
        {
          id: "TT4.P4",
          title: "Tổng các số lẻ",
          text: "Tinh tổng các số lẻ từ 1 đến n.",
          sample: "Input: 5\nOutput: 9"
        }
      ],
      homework: [
        {
          id: "TT4.H1",
          title: "Fibonacci",
          text: "In n số Fibonacci đầu tiên.",
          sample: "Input: 5\nOutput: 0 1 1 2 3"
        },
        {
          id: "TT4.H2",
          title: "Tính giai thừa",
          text: "Tính n! bằng vòng lặp.",
          sample: "Input: 4\nOutput: 24"
        },
        {
          id: "TT4.H3",
          title: "FizzBuzz",
          text: "In Fizz/Buzz/FizzBuzz từ 1 đến 20.",
          sample: "3 -> Fizz, 5 -> Buzz, 15 -> FizzBuzz"
        },
        {
          id: "TT4.H4",
          title: "Đếm số nguyên tố",
          text: "Đếm có bao nhiêu số nguyên tố trong khoảng 1..n.",
          sample: "Input: 10\nOutput: 4"
        }
      ]
    },
    eng: {
      lang: "Python",
      theory: [
        "for với range().",
        "while với điều kiện.",
        "break, continue.",
        "Lặp lồng nhau.",
      ],
      demo: `for i in range(1, 6):
    print(i, end=" ")`,
      guided: [
        {
          id: "TA4.G1",
          title: "Count from 1 to n",
          text: "In các số từ 1 đến n.",
          sample: "Input: 5\nOutput: 1 2 3 4 5"
        },
        {
          id: "TA4.G2",
          title: "Sum of Numbers",
          text: "Tính tổng từ 1 đến n.",
          sample: "Input: 4\nOutput: 10"
        }
      ],
      practice: [
        {
          id: "TA4.P1",
          title: "Multiplication Table",
          text: "In bảng cửu chương.",
          sample: "Input: 2\nOutput: 2 x 1 = 2 ..."
        },
        {
          id: "TA4.P2",
          title: "Countdown",
          text: "Đếm ngược từ n về 1.",
          sample: "Input: 5\nOutput: 5 4 3 2 1"
        },
        {
          id: "TA4.P3",
          title: "Star Pattern",
          text: "In tam giác sao.",
          sample: "Input: 3\nOutput:\n*\n**\n***"
        },
        {
          id: "TA4.P4",
          title: "Vocabulary Loop",
          text: "In từng từ trong danh sách từ vựng.",
          sample: "Input: cat dog\nOutput: cat\ndog"
        }
      ],
      homework: [
        {
          id: "TA4.H1",
          title: "Even Sum",
          text: "Tính tổng các số chẵn từ 1 đến n.",
          sample: "Input: 6\nOutput: 12"
        },
        {
          id: "TA4.H2",
          title: "FizzBuzz",
          text: "In Fizz/Buzz/FizzBuzz.",
          sample: "3 -> Fizz, 5 -> Buzz, 15 -> FizzBuzz"
        },
        {
          id: "TA4.H3",
          title: "Nested Loop Pattern",
          text: "In hình vuông sao.",
          sample: "Input: 3\nOutput:\n***\n***\n***"
        },
        {
          id: "TA4.H4",
          title: "Sentence Practice",
          text: "Viết 3 câu tiếng Anh dùng một số từ cho trước.",
          sample: "Input: I go to school\nOutput: I go to school every day."
        }
      ]
    }
  },

  {
    num: 5,
    title: "HÀM (FUNCTIONS)",
    goal: "Học sinh biết gom các đoạn code giống nhau thành hàm để chương trình gọn hơn.",
    math: {
      lang: "C++",
      theory: [
        "Hàm giúp code gọn hơn.",
        "Hàm có thể nhận tham số.",
        "Hàm có thể trả về kết quả.",
        "Hàm void và hàm có return.",
      ],
      demo: `#include <iostream>
using namespace std;

int tong(int a, int b) {
    return a + b;
}

int main() {
    cout << tong(3, 4);
    return 0;
}`,
      guided: [
        {
          id: "TT5.G1",
          title: "Hàm cộng 2 số",
          text: "Viết hàm nhận 2 số và trả về tổng.",
          sample: "Input: 2 5\nOutput: 7"
        },
        {
          id: "TT5.G2",
          title: "Hàm kiểm tra chẵn",
          text: "Viết hàm kiểm tra số chẵn hay lẻ.",
          sample: "Input: 8\nOutput: Chan"
        }
      ],
      practice: [
        {
          id: "TT5.P1",
          title: "Hàm tìm max",
          text: "Viết hàm trả về số lớn nhất trong 2 số.",
          sample: "Input: 9 4\nOutput: 9"
        },
        {
          id: "TT5.P2",
          title: "Hàm tính bình phương",
          text: "Viết hàm tính bình phương của một số.",
          sample: "Input: 5\nOutput: 25"
        },
        {
          id: "TT5.P3",
          title: "Hàm tính giai thừa",
          text: "Viết hàm tính n! bằng vòng lặp.",
          sample: "Input: 4\nOutput: 24"
        },
        {
          id: "TT5.P4",
          title: "Hàm diện tích hình chữ nhật",
          text: "Viết hàm tính diện tích hình chữ nhật.",
          sample: "Input: 5 3\nOutput: 15"
        }
      ],
      homework: [
        {
          id: "TT5.H1",
          title: "Đệ quy Fibonacci ★",
          text: "Viết hàm đệ quy fibonacci(n) — bài thử thách, không bắt buộc.",
          sample: "Input: 6\nOutput: 8"
        },
        {
          id: "TT5.H2",
          title: "Hàm kiểm tra nguyên tố",
          text: "Viết hàm kiểm tra một số có phải nguyên tố không.",
          sample: "Input: 7\nOutput: Yes"
        },
        {
          id: "TT5.H3",
          title: "Sắp xếp ba số",
          text: "Nhập 3 số rồi sắp xếp chúng từ nhỏ đến lớn (dùng if hoặc so sánh).",
          sample: "Input: 9 2 7\nOutput: 2 7 9"
        },
        {
          id: "TT5.H4",
          title: "Hàm kiểm tra số chẵn",
          text: "Viết hàm trả về true nếu số là chẵn, ngược lại false.",
          sample: "Input: 8\nOutput: True"
        }
      ]
    },
    eng: {
      lang: "Python",
      theory: [
        "Dùng def để tạo hàm.",
        "Hàm có thể có tham số.",
        "Hàm có thể return kết quả.",
        "Biết viết hàm đơn giản.",
      ],
      demo: `def add(a, b):
    return a + b

print(add(3, 4))`,
      guided: [
        {
          id: "TA5.G1",
          title: "Add Function",
          text: "Write a function that adds 2 numbers.",
          sample: "Input: 1 2\nOutput: 3"
        },
        {
          id: "TA5.G2",
          title: "Check Even",
          text: "Write a function to check even or odd.",
          sample: "Input: 6\nOutput: Even"
        }
      ],
      practice: [
        {
          id: "TA5.P1",
          title: "Find Maximum",
          text: "Write a function that returns the larger of 2 numbers.",
          sample: "Input: 7 9\nOutput: 9"
        },
        {
          id: "TA5.P2",
          title: "Square Function",
          text: "Write a function that returns the square of a number.",
          sample: "Input: 4\nOutput: 16"
        },
        {
          id: "TA5.P3",
          title: "Factorial Function",
          text: "Write a function to calculate n!.",
          sample: "Input: 5\nOutput: 120"
        },
        {
          id: "TA5.P4",
          title: "Sentence Builder Function",
          text: "Viết hàm nối tên và sở thích thành một câu tiếng Anh.",
          sample: "Input: An / reading\nOutput: My name is An. I like reading."
        }
      ],
      homework: [
        {
          id: "TA5.H1",
          title: "Recursive Countdown",
          text: "Try writing a simple recursive countdown.",
          sample: "Input: 3\nOutput: 3 2 1 0"
        },
        {
          id: "TA5.H2",
          title: "Prime Check",
          text: "Write a function to check prime numbers.",
          sample: "Input: 7\nOutput: Yes"
        },
        {
          id: "TA5.H3",
          title: "Mini Calculator",
          text: "Write a function-based mini calculator.",
          sample: "Input: 2 3\nOutput: 5"
        },
        {
          id: "TA5.H4",
          title: "Vocabulary Function",
          text: "Viết hàm in một câu dùng từ vựng cho trước.",
          sample: "Input: good morning\nOutput: Good morning."
        }
      ]
    }
  },

  {
    num: 6,
    title: "MẢNG MỘT CHIỀU / DANH SÁCH",
    goal: "Học sinh biết lưu nhiều giá trị trong một mảng/list và xử lý chúng bằng vòng lặp.",
    math: {
      lang: "C++",
      theory: [
        "Mảng là gì?",
        "Chỉ số mảng bắt đầu từ 0.",
        "Cách nhập và xuất mảng.",
        "Tìm số lớn nhất, nhỏ nhất.",
        "Sắp xếp đơn giản.",
      ],
      demo: `#include <iostream>
using namespace std;

int main() {
    int a[5] = {1, 3, 2, 5, 4};
    for (int i = 0; i < 5; i++) cout << a[i] << " ";
    return 0;
}`,
      guided: [
        {
          id: "TT6.G1",
          title: "Nhập mảng",
          text: "Nhập n phần tử và in ra mảng vừa nhập.",
          sample: "Input: 1 2 3\nOutput: 1 2 3"
        },
        {
          id: "TT6.G2",
          title: "Tính tổng mảng",
          text: "Tính tổng các phần tử của mảng.",
          sample: "Input: 1 2 3\nOutput: 6"
        }
      ],
      practice: [
        {
          id: "TT6.P1",
          title: "Tìm max",
          text: "Tìm phần tử lớn nhất trong mảng.",
          sample: "Input: 1 9 3\nOutput: 9"
        },
        {
          id: "TT6.P2",
          title: "Đếm số chẵn",
          text: "Đếm bao nhiêu phần tử chẵn trong mảng.",
          sample: "Input: 1 2 4 7\nOutput: 2"
        },
        {
          id: "TT6.P3",
          title: "Tính trung bình",
          text: "Tính giá trị trung bình của mảng.",
          sample: "Input: 2 4 6\nOutput: 4"
        },
        {
          id: "TT6.P4",
          title: "Đếm số lớn hơn",
          text: "Đếm có bao nhiêu phần tử lớn hơn một giá trị cho trước.",
          sample: "Input: 5 1 6 3 7\nOutput: 3"
        }
      ],
      homework: [
        {
          id: "TT6.H1",
          title: "Sắp xếp tăng dần",
          text: "Sắp xếp mảng theo thứ tự tăng dần.",
          sample: "Input: 5 3 1\nOutput: 1 3 5"
        },
        {
          id: "TT6.H2",
          title: "Tìm phần tử x",
          text: "Kiểm tra xem x có nằm trong mảng không.",
          sample: "Input: 2 4 6, x=4\nOutput: Found"
        },
        {
          id: "TT6.H3",
          title: "Tổng số lẻ",
          text: "Tính tổng các số lẻ trong mảng.",
          sample: "Input: 1 2 3 4\nOutput: 4"
        },
        {
          id: "TT6.H4",
          title: "Phần tử lớn thứ hai",
          text: "Tìm phần tử lớn thứ hai trong mảng.",
          sample: "Input: 1 5 3\nOutput: 3"
        }
      ]
    },
    eng: {
      lang: "Python",
      theory: [
        "List là danh sách trong Python.",
        "Duyệt list bằng for.",
        "append() để thêm phần tử.",
        "Tìm max, min, sum.",
      ],
      demo: `nums = [1, 3, 2, 5, 4]
print(max(nums))
print(sum(nums))`,
      guided: [
        {
          id: "TA6.G1",
          title: "Input List",
          text: "Enter numbers into a list and print them.",
          sample: "Input: 1 2 3\nOutput: [1, 2, 3]"
        },
        {
          id: "TA6.G2",
          title: "Find Maximum",
          text: "Find the largest number in a list.",
          sample: "Input: 4 8 2\nOutput: 8"
        }
      ],
      practice: [
        {
          id: "TA6.P1",
          title: "Sum of List",
          text: "Calculate the sum of a list.",
          sample: "Input: 1 2 3\nOutput: 6"
        },
        {
          id: "TA6.P2",
          title: "Count Even Numbers",
          text: "Count how many even numbers are in the list.",
          sample: "Input: 1 2 4 7\nOutput: 2"
        },
        {
          id: "TA6.P3",
          title: "Sort List",
          text: "Sort the list in increasing order.",
          sample: "Input: 5 3 1\nOutput: [1, 3, 5]"
        },
        {
          id: "TA6.P4",
          title: "Favorite Things",
          text: "Nhập 3 sở thích và in chúng dưới dạng câu tiếng Anh.",
          sample: "Input: reading music soccer\nOutput: I like reading, music, and soccer."
        }
      ],
      homework: [
        {
          id: "TA6.H1",
          title: "Search for x",
          text: "Check whether x exists in the list.",
          sample: "Input: 2 4 6, x=4\nOutput: Found"
        },
        {
          id: "TA6.H2",
          title: "Odd Sum",
          text: "Calculate the sum of odd numbers in the list.",
          sample: "Input: 1 2 3 4\nOutput: 4"
        },
        {
          id: "TA6.H3",
          title: "List Statistics",
          text: "Find max, min and average of a list.",
          sample: "Input: 1 2 3\nOutput: max=3, min=1, avg=2"
        },
        {
          id: "TA6.H4",
          title: "Word Count List",
          text: "Nhập danh sách từ và đếm số từ.",
          sample: "Input: hi hello yes\nOutput: 3"
        }
      ]
    }
  },

  {
    num: 7,
    title: "XỬ LÝ CHUỖI & BÀI TOÁN TỔNG HỢP",
    goal: "Học sinh biết xử lý chuỗi đơn giản và kết hợp nhiều kiến thức đã học vào bài toán tổng hợp.",
    math: {
      lang: "C++",
      theory: [
        "Chuỗi string là gì?",
        "Độ dài chuỗi.",
        "Đếm ký tự trong chuỗi.",
        "Kiểm tra chữ hoa, chữ thường.",
        "Đảo chuỗi.",
      ],
      demo: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s = "hello";
    cout << s.size();
    return 0;
}`,
      guided: [
        {
          id: "TT7.G1",
          title: "Nhập chuỗi với getline",
          text: "Nhập chuỗi có khoảng trắng bằng getline() (cin chỉ đọc tới khoảng trắng đầu tiên).",
          sample: "Input: hello world\nOutput: hello world\n#include <string>; getline(cin, s);"
        },
        {
          id: "TT7.G2",
          title: "Độ dài chuỗi",
          text: "Nhập một chuỗi và in ra độ dài của nó (dùng .size() hoặc .length()).",
          sample: "Input: hello\nOutput: 5"
        }
      ],
      practice: [
        {
          id: "TT7.P1",
          title: "Đảo chuỗi",
          text: "Đảo ngược một chuỗi ký tự.",
          sample: "Input: abc\nOutput: cba"
        },
        {
          id: "TT7.P2",
          title: "Palindrome đơn giản",
          text: "Kiểm tra chuỗi có giống khi đọc ngược không.",
          sample: "Input: level\nOutput: Yes"
        },
        {
          id: "TT7.P3",
          title: "Đếm nguyên âm",
          text: "Đếm số nguyên âm trong chuỗi.",
          sample: "Input: apple\nOutput: 2"
        },
        {
          id: "TT7.P4",
          title: "Đếm chữ số chẵn",
          text: "Viết chương trình đếm có bao nhiêu chữ số chẵn (0,2,4,6,8) trong chuỗi.",
          sample: "Input: 123460\nOutput: 4 (chữ số chẵn: 2, 4, 6, 0)"
        }
      ],
      homework: [
        {
          id: "TT7.H1",
          title: "Viết hoa đầu từ",
          text: "Viết hoa chữ cái đầu của một từ.",
          sample: "Input: hello\nOutput: Hello"
        },
        {
          id: "TT7.H2",
          title: "Chuỗi tổng hợp",
          text: "Kết hợp chuỗi và số trong một chương trình nhỏ.",
          sample: "Input: An 11\nOutput: An is 11 years old."
        },
        {
          id: "TT7.H3",
          title: "Đếm chữ cái",
          text: "Đếm số chữ cái trong câu.",
          sample: "Input: I love coding\nOutput: 11"
        },
        {
          id: "TT7.H4",
          title: "Chuỗi đối xứng số",
          text: "Kiểm tra xem một chuỗi số có phải là palindrome không.",
          sample: "Input: 1221\nOutput: Yes"
        }
      ]
    },
    eng: {
      lang: "Python",
      theory: [
        "String trong Python.",
        "Đếm ký tự bằng count().",
        "len() để lấy độ dài.",
        "Đảo chuỗi bằng slicing.",
      ],
      demo: `s = "hello"
print(len(s))
print(s[::-1])`,
      guided: [
        {
          id: "TA7.G1",
          title: "String Length",
          text: "Print the length of a string.",
          sample: "Input: hello\nOutput: 5"
        },
        {
          id: "TA7.G2",
          title: "Count a",
          text: "Count how many 'a' appear in a string.",
          sample: "Input: banana\nOutput: 3"
        }
      ],
      practice: [
        {
          id: "TA7.P1",
          title: "Reverse String",
          text: "Reverse a string.",
          sample: "Input: abc\nOutput: cba"
        },
        {
          id: "TA7.P2",
          title: "Palindrome Check",
          text: "Check if a string is a palindrome.",
          sample: "Input: level\nOutput: Yes"
        },
        {
          id: "TA7.P3",
          title: "Count Vowels",
          text: "Count vowels in a string.",
          sample: "Input: apple\nOutput: 2"
        },
        {
          id: "TA7.P4",
          title: "Word Swap",
          text: "Swap the first and last words of a sentence.",
          sample: "Input: Hello world\nOutput: world Hello"
        }
      ],
      homework: [
        {
          id: "TA7.H1",
          title: "Capitalize First Letter",
          text: "Capitalize the first letter of a word.",
          sample: "Input: hello\nOutput: Hello"
        },
        {
          id: "TA7.H2",
          title: "Mini Sentence",
          text: "Build a sentence using a name and age.",
          sample: "Input: An 11\nOutput: An is 11 years old."
        },
        {
          id: "TA7.H3",
          title: "Word Counter",
          text: "Count the number of words in a sentence.",
          sample: "Input: I love coding\nOutput: 3"
        },
        {
          id: "TA7.H4",
          title: "Article Practice",
          text: "Write a sentence using the article a or an.",
          sample: "Input: apple\nOutput: I have an apple."
        }
      ]
    }
  },

  {
    num: 8,
    title: "TỔNG ÔN & THI THỬ CUỐI KHÓA",
    goal: "Học sinh ôn lại toàn bộ kiến thức và làm bài tập tổng hợp từ dễ đến trung bình.",
    math: {
      lang: "C++",
      theory: [
        "Ôn lại biến, if, loop, hàm, mảng, chuỗi.",
        "Làm bài theo từng bước.",
        "Tập đọc đề kỹ trước khi code.",
        "Kiểm tra dữ liệu vào và ra.",
      ],
      demo: `#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    cout << n * n;
    return 0;
}`,
      guided: [
        {
          id: "TT8.G1",
          title: "Bình phương số",
          text: "Nhập n, in ra n bình phương.",
          sample: "Input: 4\nOutput: 16"
        },
        {
          id: "TT8.G2",
          title: "Tổng chữ số",
          text: "Tính tổng chữ số của một số.",
          sample: "Input: 123\nOutput: 6"
        }
      ],
      practice: [
        {
          id: "TT8.P1",
          title: "Tìm max trong mảng",
          text: "Ôn lại bài toán tìm số lớn nhất trong mảng.",
          sample: "Input: 1 7 3\nOutput: 7"
        },
        {
          id: "TT8.P2",
          title: "Đếm số chẵn",
          text: "Đếm số phần tử chẵn trong dãy số.",
          sample: "Input: 1 2 3 4\nOutput: 2"
        },
        {
          id: "TT8.P3",
          title: "Tổng các chữ số",
          text: "Tính tổng chữ số của số nguyên dương.",
          sample: "Input: 456\nOutput: 15"
        },
        {
          id: "TT8.P4",
          title: "Tổng lớn nhất",
          text: "Tìm tổng lớn nhất của một cặp số trong dãy.",
          sample: "Input: 1 7 3\nOutput: 10"
        }
      ],
      homework: [
        {
          id: "TT8.H1",
          title: "Tự ôn tập",
          text: "Giải lại 3 bài mà em thấy khó nhất.",
          sample: "Viết lại lời giải bằng lời của em."
        },
        {
          id: "TT8.H2",
          title: "Bài tổng hợp nhỏ",
          text: "Viết một chương trình có nhập, tính toán và in kết quả.",
          sample: "Input: 5 3\nOutput: 8"
        },
        {
          id: "TT8.H3",
          title: "Định hướng tiếp theo",
          text: "Tìm hiểu một cuộc thi Tin học phù hợp với lứa tuổi.",
          sample: "Ví dụ: Tin học trẻ"
        },
        {
          id: "TT8.H4",
          title: "Tổng các số lẻ",
          text: "Nhập một số n, tính tổng của tất cả các số lẻ từ 1 đến n.",
          sample: "Input: 10\nOutput: 25 (1+3+5+7+9)"
        }
      ]
    },
    eng: {
      lang: "Python",
      theory: [
        "Ôn lại print, input, if, loop, function, list, string.",
        "Làm bài đơn giản nhưng đúng từng bước.",
        "Đọc kỹ dữ liệu vào/ra.",
      ],
      demo: `n = int(input())
print(n * n)`,
      guided: [
        {
          id: "TA8.G1",
          title: "Square Number",
          text: "Print the square of n.",
          sample: "Input: 4\nOutput: 16"
        },
        {
          id: "TA8.G2",
          title: "Sum of Digits",
          text: "Calculate the sum of digits of a number.",
          sample: "Input: 123\nOutput: 6"
        }
      ],
      practice: [
        {
          id: "TA8.P1",
          title: "Find Max in List",
          text: "Find the maximum value in a list.",
          sample: "Input: 1 7 3\nOutput: 7"
        },
        {
          id: "TA8.P2",
          title: "Count Evens",
          text: "Count how many even numbers are in a list.",
          sample: "Input: 1 2 3 4\nOutput: 2"
        },
        {
          id: "TA8.P3",
          title: "Sum of List",
          text: "Calculate the sum of all numbers in a list.",
          sample: "Input: 1 2 3\nOutput: 6"
        },
        {
          id: "TA8.P4",
          title: "Write a Summary",
          text: "Viết một câu tiếng Anh tóm tắt nội dung bài toán.",
          sample: "Input: add two numbers\nOutput: Write a program to add two numbers."
        }
      ],
      homework: [
        {
          id: "TA8.H1",
          title: "Self Review",
          text: "Redo your 3 hardest exercises.",
          sample: "Write the solutions again."
        },
        {
          id: "TA8.H2",
          title: "Mini Program",
          text: "Write a small program with input, calculation, output.",
          sample: "Input: 5 3\nOutput: 8"
        },
        {
          id: "TA8.H3",
          title: "Next Step",
          text: "Learn about one programming contest for students.",
          sample: "Example: Codeforces"
        },
        {
          id: "TA8.H4",
          title: "Short English Paragraph",
          text: "Viết một đoạn ngắn bằng tiếng Anh về sở thích của bạn.",
          sample: "I like learning programming because it is fun."
        }
      ]
    }
  }
];

function esc(s) {
  return String(s).replace(/[&<>"']/g, m => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[m]));
}

function renderList(items) {
  return `<ul>${items.map(item => `<li>${esc(item)}</li>`).join("")}</ul>`;
}

function renderExercises(items, cls) {
  return items.map(item => {
    // Check if title starts with marker (e.g., "Tiêu đề ★")
    const titleWithStar = esc(item.title);
    const text = esc(item.text);
    // Sample may contain literal \n which should display as newline
    const sampleContent = esc(item.sample).replace(/\n/g, '<br>');
    return `
    <div class="${cls}">
      <strong>[${esc(item.id)}] ${titleWithStar}</strong> — ${text}
      <div class="sample">${sampleContent}</div>
    </div>
  `;
  }).join("");
}

function createTOC(weeks) {
  const toc = document.createElement("div");
  toc.className = "toc";
  toc.innerHTML = `
    <h2>II. DANH MỤC NỘI DUNG</h2>
    <p>Chọn nhanh tuần hoặc chuyên (hiển thị chủ đề, ★ = nâng cao):</p>
    <ul>${weeks.map(week => `
      <li>
        <a href="#week-${week.num}">Tuần ${week.num}: ${esc(week.title.substring(0, 35))}${week.title.length > 35 ? '...' : ''}</a>
        <span class="sub-link"><a href="#week-${week.num}-math">Toán–Tin</a> | <a href="#week-${week.num}-eng">Anh</a></span>
      </li>
    `).join("")}</ul>
    <p style="font-size: 0.9rem; color: #64748B; margin-top: 10px;">★ = bài tùy chọn/nâng cao (có thể bỏ qua cho học sinh yếu)</p>
  `;
  return toc;
}

function createWeek(week) {
  const div = document.createElement("div");
  div.className = "week";
  div.id = `week-${week.num}`;
  div.innerHTML = `
    <div class="week-title">
      <a href="#week-${week.num}">TUẦN ${week.num}: ${esc(week.title)}</a>
    </div>
    <div class="week-body">
      <p><strong>Mục tiêu:</strong> ${esc(week.goal)}</p>

      <div id="week-${week.num}-math" class="lang-title math">▶ LỚP CHUYÊN TOÁN–TIN (${esc(week.math.lang)})</div>
      <div class="subhead">📖 Nội dung lý thuyết</div>
      ${renderList(week.math.theory)}

      <div class="subhead">💻 Code minh họa</div>
      <pre class="code">${esc(week.math.demo)}</pre>

      <div class="subhead">👨‍🏫 Bài tập hướng dẫn</div>
      ${renderExercises(week.math.guided, "guided")}

      <div class="subhead">✏️ Bài tập thực hành</div>
      ${renderExercises(week.math.practice, "exercise")}

      <div class="subhead">🏠 Bài tập về nhà</div>
      ${renderExercises(week.math.homework, "homework")}

      <div id="week-${week.num}-eng" class="lang-title eng">▶ LỚP CHUYÊN ANH (${esc(week.eng.lang)})</div>
      <div class="subhead">📖 Nội dung lý thuyết</div>
      ${renderList(week.eng.theory)}

      <div class="subhead">💻 Code minh họa</div>
      <pre class="code">${esc(week.eng.demo)}</pre>

      <div class="subhead">👨‍🏫 Bài tập hướng dẫn</div>
      ${renderExercises(week.eng.guided, "guided")}

      <div class="subhead">✏️ Bài tập thực hành</div>
      ${renderExercises(week.eng.practice, "exercise")}

      <div class="subhead">🏠 Bài tập về nhà</div>
      ${renderExercises(week.eng.homework, "homework")}
    </div>
  `;

  const body = div.querySelector(".week-body");
  // collapsed by default to keep initial page short
  body.classList.add("collapsed");

  const titleDiv = div.querySelector('.week-title');
  const titleLink = titleDiv.querySelector('a');
  titleDiv.style.cursor = 'pointer';
  titleLink.setAttribute('role', 'button');
  titleLink.setAttribute('aria-expanded', 'false');

  // Toggle when clicking anywhere on the week title (including the text)
  titleDiv.addEventListener('click', (e) => {
    e.preventDefault();
    const isCollapsed = body.classList.toggle('collapsed');
    titleLink.setAttribute('aria-expanded', String(!isCollapsed));
    if (!isCollapsed) history.replaceState(null, '', `#week-${week.num}`);
  });
  return div;
}

const intro = document.createElement("div");
intro.className = "section";
intro.innerHTML = `
  <h2>I. TỔNG QUAN CHƯƠNG TRÌNH</h2>
  <h3>1.1 Mục tiêu tổng thể</h3>
  <ul>
    <li>Trang bị kiến thức lập trình cơ bản cho học sinh bước đầu tiếp cận môn Tin học.</li>
    <li>Hình thành tư duy thuật toán – phân tích bài toán – viết code – kiểm tra kết quả.</li>
    <li>Phân hóa theo đặc điểm từng lớp: Toán–Tin và Anh.</li>
    <li>Sau 8 tuần, sàng lọc học sinh tiềm năng để bổ sung vào đội tuyển Tin học.</li>
  </ul>

  <h3>1.2 Phân nhóm ngôn ngữ & phương pháp</h3>
  <table>
    <tr><th>Tiêu chí</th><th>Lớp Chuyên Toán–Tin</th><th>Lớp Chuyên Anh</th></tr>
    <tr><td>Ngôn ngữ</td><td>C++ (khuyến nghị)</td><td>Python (khuyến nghị)</td></tr>
    <tr><td>Lý do</td><td>C++ sát với Olympic Tin học; hiệu suất cao; cú pháp rèn tư duy chính xác</td><td>Python dễ đọc, ít lỗi cú pháp; phù hợp học sinh mới bắt đầu</td></tr>
    <tr><td>Phong cách</td><td>Bài tập cạnh tranh, thi đua, đặt vấn đề logic</td><td>Dự án nhỏ, kể chuyện, gắn với tiếng Anh thực tế</td></tr>
    <tr><td>Bài tập nâng cao</td><td>Có (đánh dấu ★★★)</td><td>Ít hơn, tập trung đủ nền tảng</td></tr>
    <tr><td>Định hướng đội tuyển</td><td>Sàng lọc mạnh từ tuần 5–8</td><td>Chọn lọc nhẹ nhàng, không áp lực</td></tr>
  </table>

  <h3>1.3 Cấu trúc mỗi buổi học (90 phút)</h3>
  <table>
    <tr><th>Phần</th><th>Thời gian</th><th>Nội dung</th><th>Ghi chú</th></tr>
    <tr><td>Khởi động</td><td>10 phút</td><td>Trò chơi tư duy / ôn bài cũ nhanh</td><td>Tạo không khí</td></tr>
    <tr><td>Lý thuyết</td><td>25 phút</td><td>Giảng khái niệm mới + minh họa live code</td><td>GV code trực tiếp</td></tr>
    <tr><td>Bài tập hướng dẫn</td><td>20 phút</td><td>GV làm mẫu từng bước, HS làm theo</td><td>Dễ hơn, có gợi ý rõ</td></tr>
    <tr><td>Bài tập thực hành</td><td>25 phút</td><td>HS tự làm các bài tương tự nhưng nâng dần độ khó</td><td>GV quan sát, hỗ trợ</td></tr>
    <tr><td>Tổng kết & bài tập về nhà</td><td>10 phút</td><td>Chữa nhanh, giao bài về nhà</td><td>Ghi chú lỗi sai phổ biến</td></tr>
  </table>
`;

const topAnchor = document.createElement("div");
topAnchor.id = "top";
content.appendChild(topAnchor);

// Add Expand/Collapse All buttons
const controlsDiv = document.createElement("div");
controlsDiv.style.cssText = "margin-bottom: 20px; display: flex; gap: 10px;";
const expandAllBtn = document.createElement("button");
expandAllBtn.textContent = "📖 Mở tất cả";
expandAllBtn.style.cssText = "padding: 8px 16px; background: #2563EB; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold;";
expandAllBtn.addEventListener('click', () => {
  document.querySelectorAll('.week-body').forEach(body => body.classList.remove('collapsed'));
  document.querySelectorAll('.week-title a').forEach(a => a.setAttribute('aria-expanded', 'true'));
});
const collapseAllBtn = document.createElement("button");
collapseAllBtn.textContent = "📁 Thu gọn tất cả";
collapseAllBtn.style.cssText = "padding: 8px 16px; background: #7c3aed; color: white; border: none; border-radius: 8px; cursor: pointer; font-weight: bold;";
collapseAllBtn.addEventListener('click', () => {
  document.querySelectorAll('.week-body').forEach(body => body.classList.add('collapsed'));
  document.querySelectorAll('.week-title a').forEach(a => a.setAttribute('aria-expanded', 'false'));
});
controlsDiv.appendChild(expandAllBtn);
controlsDiv.appendChild(collapseAllBtn);
content.appendChild(controlsDiv);

content.appendChild(createTOC(weeks));
// intro visible by default so users can see program overview
// To hide it, comment out the line below or add a toggle button
content.appendChild(intro);
weeks.forEach(week => content.appendChild(createWeek(week)));

// If page opens with a hash (#week-X or #week-X-eng/math), expand that week
function expandWeekByHash(hash) {
  if (!hash) return;
  const m = hash.match(/#week-(\d+)/);
  if (!m) return;
  const num = m[1];
  const weekEl = document.getElementById(`week-${num}`);
  if (!weekEl) return;
  const body = weekEl.querySelector('.week-body');
  const titleLink = weekEl.querySelector('.week-title a');
  if (body && body.classList.contains('collapsed')) {
    body.classList.remove('collapsed');
    if (titleLink) titleLink.setAttribute('aria-expanded', 'true');
  }
}

// Hook TOC links so clicking a TOC item opens the week and scrolls to it
document.addEventListener('click', (e) => {
  const a = e.target.closest('.toc a[href^="#week-"]');
  if (!a) return;
  e.preventDefault();
  const href = a.getAttribute('href');
  expandWeekByHash(href);
  const target = document.querySelector(href);
  if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  history.replaceState(null, '', href);
});

// On load, expand if hash present
expandWeekByHash(location.hash);
