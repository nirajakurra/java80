window.JAVA_GUIDE.units.push({
  id: 'u1',
  shortTitle: 'Unit 1',
  title: 'Unit 1 – Java Fundamentals, Control Flow, Arrays, Strings & Modules',
  color: '#2563eb',
  questions: [
    {
      num: 1,
      time: '4 min',
      question: 'Analyze how JVM, JRE and JDK work together during compilation and execution of a Java program. Illustrate the role of bytecode in achieving platform independence.',
      easy: [
        'JDK (Java Development Kit) is the full toolbox used to WRITE and COMPILE Java programs. It contains the compiler (javac) plus the JRE.',
        'JRE (Java Runtime Environment) is the environment used to RUN Java programs. It contains supporting libraries plus the JVM (no compiler).',
        'JVM (Java Virtual Machine) is the engine that actually EXECUTES Java bytecode (.class files) by translating it into instructions your OS understands.',
        'Bytecode is middle-level code produced by javac. It is NOT tied to Windows, Linux, or Mac — the same .class file runs anywhere that has a JVM.'
      ],
      cpp: 'In C++, g++ compiles .cpp directly into an OS-specific .exe (Windows exe will not run on Linux). In Java, javac compiles .java into neutral .class bytecode first, and each OS uses its own JVM to run it.',
      diagram: {
        type: 'nested',
        layers: [
          { label: 'JDK', sub: 'Development Tools (javac, debugger) + JRE', subOffset: 42, color: '#2563eb' },
          { label: 'JRE', sub: 'Core Libraries + JVM (runs programs)', subOffset: 42, color: '#7c3aed' },
          { label: 'JVM', sub: 'Executes .class Bytecode on any OS', subOffset: 42, color: '#16a34a' }
        ],
        caption: 'Box-in-Box Rule: JDK contains JRE, and JRE contains JVM. Flow: .java → javac → .class (bytecode) → JVM → Output.'
      },
      table: {
        title: 'JDK vs JRE vs JVM',
        headers: ['Feature', 'JDK', 'JRE', 'JVM'],
        rows: [
          ['Main Purpose', 'Develop & compile programs', 'Run programs', 'Execute bytecode'],
          ['Contains Compiler (javac)?', 'Yes', 'No', 'No'],
          ['Contains JVM?', 'Yes (via JRE)', 'Yes', 'It IS the JVM'],
          ['Works With', '.java source files', 'Compiled .class apps', '.class bytecode']
        ]
      },
      syntax: `// Step 1: Compile source code into bytecode (.class)
javac Hello.java

// Step 2: Run bytecode using JVM
java Hello`,
      filename: 'Hello.java',
      code: `public class Hello {
    public static void main(String[] args) {
        System.out.println("Hello, Java Bytecode!");
    }
}`,
      output: `Hello, Java Bytecode!`,
      explain: [
        'You write human-readable Java code inside Hello.java.',
        'JDK compiler (javac) converts Hello.java into platform-neutral bytecode stored in Hello.class.',
        'JRE supplies standard libraries (like System and String) needed at runtime.',
        'JVM loads Hello.class and executes it on Windows, Linux, or Mac — producing the output.'
      ],
      memory: 'JDK builds it → JRE hosts it → JVM runs it. Bytecode (.class) is what makes Java platform-independent.'
    },
    {
      num: 2,
      time: '3 min',
      question: "Compare Java's WORA philosophy with platform-dependent programming languages. Evaluate the advantages and limitations of Java's platform independence.",
      easy: [
        'WORA stands for "Write Once, Run Anywhere". You write and compile your Java program once into bytecode (.class).',
        'That same .class file runs on Windows, macOS, and Linux as long as a compatible JVM is installed on each machine.',
        'Platform-dependent languages compile straight into machine code built for one specific OS/CPU, so you usually have to recompile or modify code per platform.',
        'Trade-off: Java gives huge portability and easy maintenance, while needing a JVM and carrying slight extra memory/speed overhead.'
      ],
      cpp: 'C and C++ are platform-dependent at the binary level: a compiled Linux binary does not run on Windows without recompiling for Windows.',
      diagram: {
        type: 'tree',
        root: 'Program.class (Single Bytecode File)',
        branches: [
          { label: 'Windows OS', color: '#2563eb', children: ['Windows JVM', 'Runs Program'] },
          { label: 'Linux OS', color: '#16a34a', children: ['Linux JVM', 'Runs Program'] },
          { label: 'macOS', color: '#7c3aed', children: ['Mac JVM', 'Runs Program'] }
        ],
        caption: 'WORA Principle: Compile ONCE into bytecode → run on ANY OS that has its own JVM.'
      },
      table: {
        title: 'Java (WORA) vs Platform-Dependent Languages',
        headers: ['Feature', 'Java (WORA)', 'Platform-Dependent Languages'],
        rows: [
          ['Portability', 'Platform-independent bytecode', 'Platform-dependent machine code'],
          ['Output of Compilation', '.class bytecode', 'OS-specific binary (.exe / ELF)'],
          ['Runtime Requirement', 'Requires compatible JVM', 'Runs directly on OS hardware'],
          ['Maintenance', 'Single codebase', 'May need separate builds/code']
        ]
      },
      extraTable: {
        title: 'Advantages vs Limitations of Java',
        headers: ['Advantages', 'Limitations'],
        rows: [
          ['Portability: runs on many OSes', 'Requires a compatible JVM installed'],
          ['Code reusability: same bytecode reused', 'Slight execution overhead vs native code'],
          ['Less development time', 'Extra RAM used by JVM'],
          ['Easy maintenance (one codebase)', 'Some OS-specific features behave differently']
        ]
      },
      syntax: `// Same .class runs on every OS:
// Compile once:  javac App.java
// Run anywhere:  java App`,
      memory: 'WORA = Compile once to bytecode, run anywhere with JVM. Pros: portable & reusable. Cons: JVM needed, extra memory, slight overhead.'
    },
    {
      num: 3,
      time: '4 min',
      question: 'Analyze the output of a Java program involving implicit type conversion, explicit type casting and arithmetic expressions. Identify possible data loss and justify your observations.',
      easy: [
        'Type conversion means changing a value from one data type to another (for example, int to double).',
        'Implicit conversion (widening): Java automatically moves a SMALLER type into a LARGER type (int → double). No casting operator needed, usually no data loss.',
        'Explicit casting (narrowing): YOU manually force a LARGER type into a SMALLER type using (type) like (int)10.75. Decimal digits get chopped off (data loss!).',
        'Integer division trap: dividing two ints (10 / 3) gives 3, NOT 3.33 — the decimal part is silently lost!'
      ],
      cpp: 'Exact same idea as C++ implicit conversion and C-style casting (int)x, including integer division dropping the decimal part.',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Widening (Auto)', sub: 'byte → short → int → long → float → double', color: '#16a34a' },
          { label: 'Narrowing (Manual)', sub: 'double → float → long → int → short → byte', color: '#dc2626' }
        ],
        caption: 'Small → Large is safe and automatic (green). Large → Small requires (type) cast and can lose data (red).'
      },
      table: {
        title: 'Implicit Conversion vs Explicit Type Casting',
        headers: ['Feature', 'Implicit (Widening)', 'Explicit (Narrowing)'],
        rows: [
          ['Who does it?', 'Automatic by Java', 'Manual by programmer'],
          ['Cast operator?', 'Not needed', 'Needed, e.g. (int) x'],
          ['Direction', 'Smaller → Larger type', 'Larger → Smaller type'],
          ['Data loss?', 'Usually none', 'Decimal/range loss possible'],
          ['Example', 'double b = 10;  // 10.0', 'int y = (int) 10.75;  // 10']
        ]
      },
      syntax: `double b = intVar;          // implicit (widening)
int y = (int) doubleVar;    // explicit (narrowing, chops decimals)
double div = (double) p / q; // avoids integer division data loss`,
      filename: 'TypeConversion.java',
      code: `public class TypeConversion {
    public static void main(String[] args) {
        int a = 10;
        double b = a;              // implicit: int -> double
        System.out.println(b);

        double x = 10.75;
        int y = (int) x;           // explicit: chops .75
        System.out.println(y);

        int p = 10, q = 3;
        System.out.println(p + q);
        System.out.println(p / q); // integer division chops .333...
    }
}`,
      output: `10.0
10
13
3`,
      explain: [
        'double b = a converts 10 automatically into 10.0 (no data loss).',
        'int y = (int) x forces 10.75 into int, permanently dropping .75 → 10.',
        'p + q adds two integers → 13.',
        'p / q divides two integers → 3 (decimal part lost). Cast one operand to double for 3.3333.'
      ],
      memory: 'Small → Big = auto (safe). Big → Small = (cast) (loses decimals). int / int = drops decimal!'
    },
    {
      num: 4,
      time: '4 min',
      question: 'Design a Java program that accepts marks of five subjects, calculates the percentage and assigns grades using decision-making statements. Handle invalid marks appropriately.',
      easy: [
        'Decision-making statements (if, else if, else) run different code blocks depending on whether a condition is true or false.',
        'We read 5 marks with a for loop and Scanner. If any mark is < 0 or > 100, we print "Invalid marks!" and stop immediately using return.',
        'We divide total by 5.0 (NOT 5!) so Java produces a decimal percentage instead of chopping off decimals.',
        'Then an if–else if ladder assigns Grade A, B, C, D, or Fail.'
      ],
      cpp: 'Identical to C++ if / else if / else logic — only cin becomes sc.nextInt() and cout becomes System.out.println().',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Read 5 Marks', sub: 'for i = 1..5', color: '#2563eb' },
          { label: 'Validate', sub: '0 <= marks <= 100?', color: '#d97706' },
          { label: 'Percentage', sub: 'total / 5.0', color: '#7c3aed' },
          { label: 'Assign Grade', sub: 'if / else if ladder', color: '#16a34a' }
        ],
        caption: 'If validation fails (< 0 or > 100), print "Invalid marks!" and exit early with return;'
      },
      table: {
        title: 'Grade Criteria Table',
        headers: ['Percentage Range', 'Grade'],
        rows: [
          ['90 – 100', 'Grade A'],
          ['75 – 89', 'Grade B'],
          ['60 – 74', 'Grade C'],
          ['40 – 59', 'Grade D'],
          ['Below 40', 'Fail']
        ]
      },
      syntax: `if (condition1) {
    // runs if condition1 is true
} else if (condition2) {
    // runs if condition2 is true
} else {
    // fallback if all above are false
}`,
      filename: 'StudentGrade.java',
      code: `import java.util.Scanner;

public class StudentGrade {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        int total = 0, marks;

        for (int i = 1; i <= 5; i++) {
            System.out.print("Enter marks: ");
            marks = sc.nextInt();

            if (marks < 0 || marks > 100) {
                System.out.println("Invalid marks!");
                sc.close();
                return;
            }
            total = total + marks;
        }

        double percentage = total / 5.0; // 5.0 prevents integer division
        System.out.println("Percentage: " + percentage);

        if (percentage >= 90)
            System.out.println("Grade A");
        else if (percentage >= 75)
            System.out.println("Grade B");
        else if (percentage >= 60)
            System.out.println("Grade C");
        else if (percentage >= 40)
            System.out.println("Grade D");
        else
            System.out.println("Fail");

        sc.close();
    }
}`,
      output: `Enter marks: 80
Enter marks: 90
Enter marks: 85
Enter marks: 75
Enter marks: 70
Percentage: 80.0
Grade B`,
      explain: [
        'Scanner sc = new Scanner(System.in) lets Java read keyboard input.',
        'if (marks < 0 || marks > 100) rejects impossible marks right away.',
        'total / 5.0 ensures decimal precision (80.0 instead of 80).',
        'if–else if checks from highest grade down to lowest so only the first matching grade prints.'
      ],
      memory: 'Validate 0..100 first → divide by 5.0 (not 5!) → check grades top-down (90, 75, 60, 40).'
    },
    {
      num: 5,
      time: '5 min',
      question: 'Compare traditional switch statements with modern switch expressions. Develop a Java program using switch expressions to implement a menu-driven calculator.',
      easy: [
        'A traditional switch uses case 1: ... break; and can accidentally "fall through" into the next case if you forget break.',
        'A modern switch expression (Java 14+) uses arrow syntax (case 1 -> ...), has NO fall-through, and can directly return a value into a variable!',
        'If an arrow case needs multiple lines inside { ... }, you return its value using the yield keyword.',
        'Don\'t forget the semicolon ; after the closing brace }; because the whole switch is assigning a value.'
      ],
      cpp: 'C++ only has the traditional switch with break. Modern Java switch expressions with -> and yield are cleaner and safer.',
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'Traditional switch', sub: 'case 1: ... break;  (statement, fall-through risk)', color: '#64748b' },
          { label: 'Modern switch expression', sub: 'case 1 -> val;  (returns value, NO fall-through, yield)', color: '#2563eb' }
        ],
        caption: 'Remember the two big keywords for modern switch: arrow (->) and yield (returns from multi-line block).'
      },
      table: {
        title: 'Traditional Switch vs Modern Switch Expression',
        headers: ['Feature', 'Traditional Switch', 'Modern Switch Expression'],
        rows: [
          ['Syntax', 'case 1: ... break;', 'case 1 -> ...'],
          ['Fall-through', 'Yes (if break omitted)', 'No fall-through with ->'],
          ['Returns value?', 'No (statement only)', 'Yes (can assign to variable)'],
          ['Multi-line return', 'Not supported', 'Uses yield value;'],
          ['Code length', 'Longer', 'Shorter & cleaner']
        ]
      },
      syntax: `double result = switch (choice) {
    case 1 -> a + b;
    case 2 -> {
        // multi-line block needs yield
        yield a / b;
    }
    default -> 0;
};   // <-- semicolon required!`,
      filename: 'Calculator.java',
      code: `import java.util.Scanner;

public class Calculator {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.println("1. Addition");
        System.out.println("2. Subtraction");
        System.out.println("3. Multiplication");
        System.out.println("4. Division");

        System.out.print("Enter choice: ");
        int choice = sc.nextInt();

        System.out.print("Enter first number: ");
        double a = sc.nextDouble();

        System.out.print("Enter second number: ");
        double b = sc.nextDouble();

        double result = switch (choice) {
            case 1 -> a + b;
            case 2 -> a - b;
            case 3 -> a * b;
            case 4 -> {
                if (b == 0) {
                    System.out.println("Cannot divide by zero");
                    yield 0;
                }
                yield a / b;
            }
            default -> {
                System.out.println("Invalid choice");
                yield 0;
            }
        };

        System.out.println("Result: " + result);
        sc.close();
    }
}`,
      output: `1. Addition
2. Subtraction
3. Multiplication
4. Division
Enter choice: 1
Enter first number: 20
Enter second number: 10
Result: 30.0`,
      explain: [
        'switch (choice) evaluates choice and directly assigns the matched result into double result.',
        'Cases 1–3 are single-line expressions using -> (no break needed!).',
        'Case 4 and default have multiple lines inside { ... }, so they use yield to return the value.',
        'Division checks b == 0 first to avoid dividing by zero.'
      ],
      memory: 'Arrow (->) = no break, no fall-through. Multi-line block = yield. Always end switch expression with };'
    },
    {
      num: 6,
      time: '5 min',
      question: 'Analyze the differences between for, while and do-while loops. Develop a program to generate all Armstrong numbers within a user-specified range using an appropriate looping construct.',
      easy: [
        'A loop repeats code. for is best when you know the start/end count. while repeats while a condition is true. do-while runs the body FIRST, so it always runs at least once.',
        'An Armstrong number equals the sum of its digits each raised to the power of the total digit count (example: 153 has 3 digits → 1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153).',
        'Here we use ALL 3 loops: for checks every number in range, do-while counts digits, while extracts each digit using % 10 and sums Math.pow(digit, digits).'
      ],
      cpp: 'for, while, do-while syntax is 100% identical to C++. Math.pow(a, b) replaces pow(a, b) from <cmath>.',
      diagram: {
        type: 'boxes',
        cols: 3,
        items: [
          { label: 'for loop', sub: 'Range: start → end (Entry-controlled)', color: '#2563eb' },
          { label: 'do-while loop', sub: 'Count digits (Runs >= 1 time, Exit-controlled)', color: '#7c3aed' },
          { label: 'while loop', sub: 'Extract % 10 & sum Math.pow()', color: '#16a34a' }
        ],
        caption: '153 example: digits = 3 → (1³ + 5³ + 3³) = 1 + 125 + 27 = 153 → Armstrong!'
      },
      table: {
        title: 'Comparison of for, while and do-while Loops',
        headers: ['Feature', 'for loop', 'while loop', 'do-while loop'],
        rows: [
          ['Best Used When', 'Repetitions are known', 'Depends on condition', 'Must run at least once'],
          ['Condition Checked', 'Before execution', 'Before execution', 'After execution'],
          ['Control Type', 'Entry-controlled', 'Entry-controlled', 'Exit-controlled'],
          ['Minimum Runs', '0 times', '0 times', '1 time']
        ]
      },
      syntax: `for (init; cond; update) { ... }
while (cond) { ... }
do { ... } while (cond);   // semicolon required!`,
      filename: 'Armstrong.java',
      code: `import java.util.Scanner;

public class Armstrong {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter starting number: ");
        int start = sc.nextInt();

        System.out.print("Enter ending number: ");
        int end = sc.nextInt();

        for (int n = start; n <= end; n++) {
            int digits = 0, sum = 0;
            int temp = n;

            // Count digits (handles 0 properly because do-while runs once)
            do {
                digits++;
                temp = temp / 10;
            } while (temp > 0);

            temp = n;
            while (temp > 0) {
                int digit = temp % 10;
                sum += (int) Math.pow(digit, digits);
                temp = temp / 10;
            }

            if (sum == n) {
                System.out.println(n);
            }
        }
        sc.close();
    }
}`,
      output: `Enter starting number: 1
Enter ending number: 500
1
2
3
4
5
6
7
8
9
153
370
371
407`,
      explain: [
        'for loop visits every integer n from start to end.',
        'do-while divides by 10 repeatedly to count how many digits n has.',
        'while extracts the last digit with temp % 10, raises it to digits with Math.pow(), adds to sum, then drops the last digit with temp / 10.',
        'If sum == n, print n.'
      ],
      memory: 'for = known count, while = entry condition, do-while = runs at least once. Armstrong: 153, 370, 371, 407.'
    },
    {
      num: 7,
      time: '4 min',
      question: 'Develop a Java program to find the second-largest and second-smallest elements in an integer array without sorting the array. Explain the logic used.',
      easy: [
        'Keep 4 trackers: largest, secondLargest (start at Integer.MIN_VALUE), smallest, secondSmallest (start at Integer.MAX_VALUE).',
        'Scan the array ONCE using a for-each loop: for (int n : a).',
        'If n beats largest, demote old largest to secondLargest and update largest = n. Else if n is strictly between them (n != largest), update secondLargest.',
        'Do the exact mirror check for smallest and secondSmallest. No sorting needed — super fast O(n)!'
      ],
      cpp: 'Exact same as C++! INT_MIN / INT_MAX become Integer.MIN_VALUE / Integer.MAX_VALUE, and for (int n : a) is the same range-based for loop.',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Init 4 Vars', sub: 'MIN_VALUE & MAX_VALUE', color: '#64748b' },
          { label: 'n > largest?', sub: '2nd = old largest; largest = n', color: '#2563eb' },
          { label: 'n < smallest?', sub: '2nd = old smallest; smallest = n', color: '#d97706' },
          { label: 'Print Results', sub: 'Single O(n) pass!', color: '#16a34a' }
        ],
        caption: 'Always include && n != largest (and n != smallest) so duplicate max/min values do not break the 2nd place value.'
      },
      syntax: `int[] a = {10, 20, 30, 40, 50};
int largest = Integer.MIN_VALUE;
int smallest = Integer.MAX_VALUE;
for (int n : a) { /* compare & update */ }`,
      filename: 'ArrayExample.java',
      code: `public class ArrayExample {
    public static void main(String[] args) {
        int[] a = {10, 20, 30, 40, 50};

        int largest = Integer.MIN_VALUE;
        int secondLargest = Integer.MIN_VALUE;
        int smallest = Integer.MAX_VALUE;
        int secondSmallest = Integer.MAX_VALUE;

        for (int n : a) {
            if (n > largest) {
                secondLargest = largest;
                largest = n;
            } else if (n > secondLargest && n != largest) {
                secondLargest = n;
            }

            if (n < smallest) {
                secondSmallest = smallest;
                smallest = n;
            } else if (n < secondSmallest && n != smallest) {
                secondSmallest = n;
            }
        }

        System.out.println("Second Largest: " + secondLargest);
        System.out.println("Second Smallest: " + secondSmallest);
    }
}`,
      output: `Second Largest: 40
Second Smallest: 20`,
      explain: [
        'Integer.MIN_VALUE guarantees the first element becomes largest; Integer.MAX_VALUE guarantees it becomes smallest.',
        'When a new largest arrives, old largest slides into secondLargest.',
        'n != largest and n != smallest prevent duplicates (like {50, 50, 40}) from setting both largest & secondLargest to 50.',
        'Edge case: if the array has fewer than 2 distinct values, we check against MIN_VALUE / MAX_VALUE before printing.'
      ],
      memory: '4 variables (MIN/MAX) + 1 loop + "old champion becomes 2nd place" + check != to ignore duplicates.'
    },
    {
      num: 8,
      time: '5 min',
      question: 'Design a Java program to perform matrix addition, multiplication and transpose operations using two-dimensional arrays.',
      easy: [
        'A matrix is stored in Java as a 2D array: int[][] a = {{1, 2}, {3, 4}};',
        'Addition: add matching cells → add[i][j] = a[i][j] + b[i][j] (needs SAME dimensions).',
        'Multiplication: 3 nested loops (i, j, k) → mul[i][j] += a[i][k] * b[k][j] (needs cols of A == rows of B).',
        'Transpose: swap row and column → trans[i][j] = a[j][i].'
      ],
      cpp: 'Unlike C++ int a[2][2], Java writes int[][] a = new int[2][2]; — brackets go after int, and all cells auto-initialize to 0!',
      diagram: {
        type: 'boxes',
        cols: 3,
        items: [
          { label: 'Addition (2 loops)', sub: 'add[i][j] = a[i][j] + b[i][j]', color: '#2563eb' },
          { label: 'Multiply (3 loops)', sub: 'mul[i][j] += a[i][k] * b[k][j]', color: '#7c3aed' },
          { label: 'Transpose (2 loops)', sub: 'trans[i][j] = a[j][i]', color: '#16a34a' }
        ],
        caption: 'Java auto-initializes new int[2][2] to all zeros, so mul[i][j] += ... works safely right away!'
      },
      table: {
        title: 'Matrix Operation Rules',
        headers: ['Operation', 'Condition', 'Formula'],
        rows: [
          ['Addition', 'Same rows & columns', 'add[i][j] = a[i][j] + b[i][j]'],
          ['Multiplication', 'Cols of A = Rows of B', 'mul[i][j] += a[i][k] * b[k][j]'],
          ['Transpose', 'Any matrix size', 'trans[i][j] = a[j][i]']
        ]
      },
      syntax: `int[][] a = {{1, 2}, {3, 4}};
int[][] res = new int[2][2];   // initialized to 0 automatically`,
      filename: 'Matrix.java',
      code: `public class Matrix {
    public static void main(String[] args) {
        int[][] a = {{1, 2}, {3, 4}};
        int[][] b = {{5, 6}, {7, 8}};

        int[][] add = new int[2][2];
        int[][] mul = new int[2][2];
        int[][] trans = new int[2][2];

        // Matrix Addition
        for (int i = 0; i < 2; i++) {
            for (int j = 0; j < 2; j++) {
                add[i][j] = a[i][j] + b[i][j];
            }
        }

        // Matrix Multiplication
        for (int i = 0; i < 2; i++) {
            for (int j = 0; j < 2; j++) {
                for (int k = 0; k < 2; k++) {
                    mul[i][j] += a[i][k] * b[k][j];
                }
            }
        }

        // Matrix Transpose
        for (int i = 0; i < 2; i++) {
            for (int j = 0; j < 2; j++) {
                trans[i][j] = a[j][i];
            }
        }

        System.out.println("Addition:");
        print(add);
        System.out.println("Multiplication:");
        print(mul);
        System.out.println("Transpose:");
        print(trans);
    }

    static void print(int[][] m) {
        for (int i = 0; i < 2; i++) {
            for (int j = 0; j < 2; j++) {
                System.out.print(m[i][j] + " ");
            }
            System.out.println();
        }
    }
}`,
      output: `Addition:
6 8
10 12
Multiplication:
19 22
43 50
Transpose:
1 3
2 4`,
      explain: [
        'new int[2][2] allocates a 2×2 matrix filled with 0s.',
        'Addition uses 2 loops; Multiplication uses 3 loops (row i of A × col j of B); Transpose swaps indices [j][i].',
        'A helper static void print() avoids repeating printing loops 3 times.'
      ],
      memory: 'Add = i,j (+). Mul = i,j,k (+= a[i][k]*b[k][j]). Transpose = swap [j][i].'
    },
    {
      num: 9,
      time: '4 min',
      question: 'Evaluate the differences between String, StringBuilder and StringBuffer with respect to immutability, memory utilization and thread safety. Recommend an appropriate class for a text-processing application.',
      easy: [
        'String is IMMUTABLE: once created, its text cannot change. Modifying it creates a brand-new String object in memory.',
        'StringBuilder is MUTABLE: it edits the SAME text buffer in place. Fast, low memory, NOT thread-safe.',
        'StringBuffer is MUTABLE AND THREAD-SAFE: just like StringBuilder, except its methods are synchronized so multiple threads can safely edit it (slightly slower).',
        'Recommendation: use StringBuilder for frequent edits in single-threaded text-processing apps; StringBuffer only when shared across threads; String for constant text.'
      ],
      cpp: 'C++ std::string is mutable (like Java StringBuilder). Java String is intentionally immutable for security and String-pool sharing.',
      diagram: {
        type: 'boxes',
        cols: 3,
        items: [
          { label: 'String', sub: 'Immutable • New object • Safe', color: '#dc2626' },
          { label: 'StringBuilder', sub: 'Mutable • Fastest • NOT thread-safe', color: '#16a34a' },
          { label: 'StringBuffer', sub: 'Mutable • Slower • Thread-safe', color: '#2563eb' }
        ],
        caption: 'Best choice for text processing: StringBuilder (single thread) or StringBuffer (multiple threads).'
      },
      table: {
        title: 'String vs StringBuilder vs StringBuffer',
        headers: ['Feature', 'String', 'StringBuilder', 'StringBuffer'],
        rows: [
          ['Mutability', 'Immutable (cannot change)', 'Mutable (changes in place)', 'Mutable (changes in place)'],
          ['Modification', 'Creates new object', 'Edits same object', 'Edits same object'],
          ['Memory', 'High for repeated edits', 'Low (reuses buffer)', 'Low (reuses buffer)'],
          ['Thread Safety', 'Safe (due to immutability)', 'Not thread-safe', 'Thread-safe (synchronized)'],
          ['Speed', 'Slowest for edits', 'Fastest for edits', 'Slower than StringBuilder']
        ]
      },
      syntax: `String s = "Hello";                       // immutable
StringBuilder sb = new StringBuilder("Hello"); // fast, single-thread
sb.append(" Java");
StringBuffer sbuf = new StringBuffer("Hello"); // thread-safe`,
      filename: 'StringDemo.java',
      code: `public class StringDemo {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder("Hello");
        sb.append(" Java");
        System.out.println(sb);
    }
}`,
      output: `Hello Java`,
      explain: [
        'append() modifies the existing StringBuilder object directly without creating extra garbage objects.',
        'For single-threaded text-processing apps, StringBuilder is the best recommendation.'
      ],
      memory: 'String = immutable. StringBuilder = fast mutable. StringBuffer = thread-safe mutable.'
    },
    {
      num: 10,
      time: '4 min',
      question: 'Develop a Java program to check whether a given string is a palindrome after removing spaces and ignoring case differences. Use appropriate String methods.',
      easy: [
        'A palindrome reads the exact same forward and backward (like MADAM, LEVEL, "nurses run").',
        'Step 1: Read a full line with sc.nextLine().',
        'Step 2: Clean it → replace(" ", "") removes spaces, toLowerCase() ignores capital/small differences.',
        'Step 3: Reverse it using new StringBuilder(str).reverse().toString().',
        'Step 4: Compare using str.equals(rev) — NEVER use ==!'
      ],
      cpp: 'Unlike C++ (s1 == s2), in Java str == rev checks if both are the SAME object in memory and returns false even when text matches! Always use .equals().',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Input Line', sub: '"Madam In Eden"', color: '#64748b' },
          { label: 'Clean', sub: 'replace(" ","").toLowerCase()', color: '#2563eb' },
          { label: 'Reverse', sub: 'StringBuilder.reverse()', color: '#7c3aed' },
          { label: 'Compare', sub: 'str.equals(rev)', color: '#16a34a' }
        ],
        caption: '4-step pipeline: Remove spaces → Lowercase → Reverse → .equals().'
      },
      table: {
        title: 'Important String Methods Used',
        headers: ['Method', 'What It Does'],
        rows: [
          ['nextLine()', 'Reads full sentence including spaces'],
          ['replace(" ", "")', 'Removes all space characters'],
          ['toLowerCase()', 'Converts uppercase to lowercase'],
          ['reverse()', 'Reverses characters in StringBuilder'],
          ['toString()', 'Converts StringBuilder back to String'],
          ['equals()', 'Compares actual text content of two Strings']
        ]
      },
      syntax: `str = str.replace(" ", "").toLowerCase();
String rev = new StringBuilder(str).reverse().toString();
boolean ok = str.equals(rev);`,
      filename: 'Palindrome.java',
      code: `import java.util.Scanner;

public class Palindrome {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a string: ");
        String str = sc.nextLine();

        str = str.replace(" ", "").toLowerCase();
        String rev = new StringBuilder(str).reverse().toString();

        if (str.equals(rev)) {
            System.out.println("Palindrome");
        } else {
            System.out.println("Not Palindrome");
        }
        sc.close();
    }
}`,
      output: `Enter a string: Madam
Palindrome`,
      explain: [
        'replace(" ", "") strips spaces so "never odd or even" becomes "neveroddoreven".',
        'toLowerCase() ensures "M" and "m" match.',
        'String has no .reverse() method, so we temporarily wrap it in StringBuilder.'
      ],
      memory: 'Spaces out → lowercase → StringBuilder reverse → .equals() (NEVER ==!).'
    },
    {
      num: 11,
      time: '4 min',
      question: 'Analyze the time and space implications of repeatedly concatenating strings using the + operator and StringBuilder. Design a more efficient implementation for generating a large text sequence.',
      easy: [
        'Because String is immutable, using s = s + "Java " inside a loop creates a BRAND-NEW String every iteration and copies all previous characters into it!',
        'That means for n iterations, + takes O(n²) TIME and creates O(n²) total temporary garbage memory!',
        'StringBuilder keeps one resizable internal array and simply appends at the end — taking O(n) amortized TIME and O(n) SPACE.'
      ],
      cpp: 'Like doing s = s + "x" (copying) vs s += "x" / s.append("x") (in-place buffer) in C++.',
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: '+ in loop → O(n²)', sub: 'Copies 1 + 2 + 3 + ... + n chars (tons of garbage!)', color: '#dc2626' },
          { label: 'StringBuilder → O(n)', sub: 'Single buffer reused with .append()', color: '#16a34a' }
        ],
        caption: 'For n = 100,000 appends: + does ~5 billion char copies; StringBuilder does ~100,000!'
      },
      table: {
        title: 'Time & Space: + Operator vs StringBuilder',
        headers: ['Metric', 'String with + in loop', 'StringBuilder.append()'],
        rows: [
          ['Time Complexity', 'O(n²) — copies whole string each time', 'O(n) amortized'],
          ['Space / Garbage', 'O(n²) temporary String objects', 'O(n) single resizable buffer'],
          ['Mutability', 'Immutable', 'Mutable'],
          ['Speed on Large Text', 'Very slow', 'Very fast']
        ]
      },
      syntax: `StringBuilder sb = new StringBuilder();
for (int i = 1; i <= n; i++) {
    sb.append("Java ");
}
String result = sb.toString();`,
      filename: 'TextExample.java',
      code: `public class TextExample {
    public static void main(String[] args) {
        StringBuilder sb = new StringBuilder();

        for (int i = 1; i <= 5; i++) {
            sb.append("Java ");
        }

        System.out.println(sb);
    }
}`,
      output: `Java Java Java Java Java `,
      explain: [
        'Instead of creating 5 intermediate String objects, sb appends directly into its internal buffer.',
        'At the end, println(sb) prints the final combined sequence cleanly.'
      ],
      memory: '+ in loop = O(n²) slow garbage maker. StringBuilder = O(n) fast buffer reuse!'
    },
    {
      num: 12,
      time: '4 min',
      question: 'Design a Java program that accepts a sentence and identifies the frequency of each word using suitable data structures or arrays.',
      easy: [
        'We want to count how many times each word appears in a sentence.',
        'HashMap<String, Integer> is perfect: Key = word, Value = count.',
        'Split the sentence on spaces using str.split("\\\\s+") (remember DOUBLE backslash inside Java strings!).',
        'For each word, map.getOrDefault(word, 0) + 1 fetches old count (or 0 if new) and adds 1.'
      ],
      cpp: 'Exact equivalent of C++ unordered_map<string, int> freq; freq[word]++; — Java just writes map.put(word, map.getOrDefault(word, 0) + 1);',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Input Sentence', sub: '"Java is easy Java"', color: '#64748b' },
          { label: 'toLowerCase + split', sub: '["java","is","easy","java"]', color: '#2563eb' },
          { label: 'HashMap<String,Int>', sub: 'getOrDefault(w,0) + 1', color: '#7c3aed' },
          { label: 'Print keySet()', sub: 'java:2, is:1, easy:1', color: '#16a34a' }
        ],
        caption: 'HashMap stores unique words as keys and their running counts as values.'
      },
      table: {
        title: 'Key Methods in WordFrequency',
        headers: ['Method', 'Purpose'],
        rows: [
          ['toLowerCase()', 'Makes "Java" and "java" count together'],
          ['split("\\\\s+")', 'Splits sentence by 1 or more spaces'],
          ['getOrDefault(k, 0)', 'Returns current count or 0 if not present'],
          ['put(k, v)', 'Inserts or updates the count for word k'],
          ['keySet()', 'Returns all unique keys (words) to loop over']
        ]
      },
      syntax: `HashMap<String, Integer> map = new HashMap<>();
for (String word : words) {
    map.put(word, map.getOrDefault(word, 0) + 1);
}`,
      filename: 'WordFrequency.java',
      code: `import java.util.*;

public class WordFrequency {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter a sentence: ");
        String str = sc.nextLine().toLowerCase().trim();
        String[] words = str.split("\\s+");

        HashMap<String, Integer> map = new HashMap<>();
        for (String word : words) {
            map.put(word, map.getOrDefault(word, 0) + 1);
        }

        System.out.println("Word Frequency:");
        for (String word : map.keySet()) {
            System.out.println(word + " : " + map.get(word));
        }
        sc.close();
    }
}`,
      output: `Enter a sentence: Java is easy Java is useful
Word Frequency:
java : 2
is : 2
easy : 1
useful : 1`,
      explain: [
        'trim() + toLowerCase() cleans leading/trailing spaces and normalizes case.',
        'split("\\\\s+") breaks the sentence into an array of words.',
        'getOrDefault(word, 0) + 1 replaces the if-contains check in one clean line!'
      ],
      memory: 'C++ freq[w]++  ===  Java map.put(w, map.getOrDefault(w, 0) + 1).'
    },
    {
      num: 13,
      time: '4 min',
      question: 'Evaluate the importance of Java modules introduced in JDK 9. Design a simple modular application by identifying suitable module declarations and dependencies.',
      easy: [
        'A module (JDK 9+) is a container ABOVE packages — it groups related packages together.',
        'It solves two big problems: strong encapsulation (hides internal packages) and explicit dependencies (declares what other modules it needs).',
        'Each module has a tiny file called module-info.java using 3 keywords: module, exports, requires.'
      ],
      cpp: 'Think of a module like a clean library boundary that decides which headers are public (exports) and which external libraries you link (requires).',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'module com.greeting', sub: 'exports com.greeting;', color: '#16a34a' },
          { label: 'requires →', sub: 'Dependency link', color: '#64748b' },
          { label: 'module com.main', sub: 'requires com.greeting;', color: '#2563eb' }
        ],
        caption: 'Only packages listed in "exports" can be used by another module that writes "requires".'
      },
      table: {
        title: 'JDK 9 Module Keywords',
        headers: ['Keyword', 'Meaning'],
        rows: [
          ['module', 'Declares a module in module-info.java'],
          ['exports', 'Makes a package visible to other modules'],
          ['requires', 'Declares dependency on another module']
        ]
      },
      syntax: `// module-info.java (provider)
module com.greeting {
    exports com.greeting;
}

// module-info.java (consumer)
module com.main {
    requires com.greeting;
}`,
      filename: 'Two Modules (module-info.java + classes)',
      code: `// 1) com.greeting/module-info.java
module com.greeting {
    exports com.greeting;
}

// 2) com.greeting/com/greeting/Greeting.java
package com.greeting;
public class Greeting {
    public void display() {
        System.out.println("Welcome to Java");
    }
}

// 3) com.main/module-info.java
module com.main {
    requires com.greeting;
}

// 4) com.main/com/main/Main.java
package com.main;
import com.greeting.Greeting;
public class Main {
    public static void main(String[] args) {
        Greeting g = new Greeting();
        g.display();
    }
}`,
      output: `Welcome to Java`,
      explain: [
        'com.greeting explicitly shares its package using exports com.greeting;.',
        'com.main explicitly asks for it using requires com.greeting;.',
        'Any package NOT exported stays hidden inside its module (strong security!).'
      ],
      memory: '3 keywords: module (name it), exports (share it), requires (use it).'
    },
    {
      num: 14,
      time: '3 min',
      question: 'Develop a console-based Java program using Scanner to accept student details, calculate total marks and percentage, and display a formatted student report.',
      easy: [
        'Uses Scanner to read name (nextLine()), roll number (nextInt()), and 5 subject marks (for loop).',
        'Validates each mark is between 0 and 100 — if invalid, prints error, closes Scanner, and returns.',
        'Computes percentage = total / 5.0 (same as (total / 500.0) * 100) and prints a neat formatted report.'
      ],
      cpp: 'Almost identical to Unit 1 Q4, just adds name + roll number at the top and formats the final report.',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Name & Roll', sub: 'nextLine() then nextInt()', color: '#2563eb' },
          { label: '5 Marks Loop', sub: 'Validate 0..100', color: '#d97706' },
          { label: 'Compute %', sub: 'total / 5.0', color: '#7c3aed' },
          { label: 'Print Report', sub: 'Formatted console output', color: '#16a34a' }
        ],
        caption: 'Input trap: putting nextLine() BEFORE nextInt() avoids the leftover newline bug!'
      },
      syntax: `Scanner sc = new Scanner(System.in);
String name = sc.nextLine();   // read line first
int roll = sc.nextInt();`,
      filename: 'StudentReport.java',
      code: `import java.util.Scanner;

public class StudentReport {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter student name: ");
        String name = sc.nextLine();

        System.out.print("Enter roll number: ");
        int roll = sc.nextInt();

        int total = 0;
        for (int i = 1; i <= 5; i++) {
            System.out.print("Enter marks of subject " + i + ": ");
            int marks = sc.nextInt();

            if (marks < 0 || marks > 100) {
                System.out.println("Invalid marks!");
                sc.close();
                return;
            }
            total += marks;
        }

        double percentage = total / 5.0;

        System.out.println("\\n--- Student Report ---");
        System.out.println("Name: " + name);
        System.out.println("Roll Number: " + roll);
        System.out.println("Total Marks: " + total);
        System.out.println("Percentage: " + percentage + "%");

        sc.close();
    }
}`,
      output: `--- Student Report ---
Name: Rahul
Roll Number: 101
Total Marks: 400
Percentage: 80.0%`,
      explain: [
        'nextLine() reads spaces in a full name like "Rahul Sharma".',
        'nextInt() reads roll and each subject mark.',
        'Percentage = (Total Marks / 500) × 100, which simplifies cleanly to total / 5.0.'
      ],
      memory: 'Read nextLine() FIRST, then nextInt(). Validate 0..100. Divide by 5.0.'
    },
    {
      num: 15,
      time: '6 min',
      question: 'Analyze the limitations of storing student records using individual variables and arrays. Design a menu-driven console-based Student Management System supporting add, display, search and update operations.',
      easy: [
        'Individual variables only hold 1 student. Arrays hold many, BUT have a FIXED size and make parallel arrays (names[], rolls[], marks[]) messy.',
        'Solution: group roll, name, marks inside a Student class, and store objects inside a dynamic ArrayList<Student>!',
        'Use while (true) + switch (ch) to repeat the 5-option menu: 1. Add, 2. Display, 3. Search, 4. Update, 5. Exit.'
      ],
      cpp: 'Exact equivalent of struct/class Student + std::vector<Student> list; list.push_back(Student(r, n, m));!',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'while (true)', sub: 'Show 5-item menu', color: '#2563eb' },
          { label: 'switch (ch)', sub: '1:Add 2:Show 3:Find 4:Edit 5:Exit', color: '#7c3aed' },
          { label: 'ArrayList<Student>', sub: 'Grows dynamically!', color: '#16a34a' }
        ],
        caption: 'ArrayList replaces fixed-size arrays so you can add unlimited Student objects.'
      },
      table: {
        title: 'Limitations of Variables/Arrays vs Student class + ArrayList',
        headers: ['Approach', 'Limitation / Advantage'],
        rows: [
          ['Individual variables', 'Cannot scale beyond a few students'],
          ['Plain arrays', 'Fixed size; hard to search/update multiple parallel arrays'],
          ['Student + ArrayList', 'Groups related fields + grows automatically!']
        ]
      },
      syntax: `ArrayList<Student> list = new ArrayList<>();
list.add(new Student(r, n, m));
for (Student s : list) { /* display / search / update */ }`,
      filename: 'StudentManagement.java',
      code: `import java.util.*;

class Student {
    int roll;
    String name;
    int marks;

    Student(int r, String n, int m) {
        roll = r;
        name = n;
        marks = m;
    }
}

public class StudentManagement {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<Student> list = new ArrayList<>();

        while (true) {
            System.out.println("\\n1. Add Student");
            System.out.println("2. Display Students");
            System.out.println("3. Search Student");
            System.out.println("4. Update Student");
            System.out.println("5. Exit");
            System.out.print("Enter choice: ");
            int ch = sc.nextInt();

            switch (ch) {
                case 1:
                    System.out.print("Enter roll: ");
                    int r = sc.nextInt();
                    System.out.print("Enter name: ");
                    String n = sc.next();
                    System.out.print("Enter marks: ");
                    int m = sc.nextInt();
                    list.add(new Student(r, n, m));
                    System.out.println("Student Added");
                    break;
                case 2:
                    for (Student s : list) {
                        System.out.println(s.roll + " " + s.name + " " + s.marks);
                    }
                    break;
                case 3:
                    System.out.print("Enter roll: ");
                    r = sc.nextInt();
                    boolean foundSearch = false;
                    for (Student s : list) {
                        if (s.roll == r) {
                            System.out.println(s.roll + " " + s.name + " " + s.marks);
                            foundSearch = true;
                        }
                    }
                    if (!foundSearch) System.out.println("Student not found");
                    break;
                case 4:
                    System.out.print("Enter roll: ");
                    r = sc.nextInt();
                    boolean foundUpdate = false;
                    for (Student s : list) {
                        if (s.roll == r) {
                            System.out.print("Enter new marks: ");
                            s.marks = sc.nextInt();
                            System.out.println("Record Updated");
                            foundUpdate = true;
                        }
                    }
                    if (!foundUpdate) System.out.println("Student not found");
                    break;
                case 5:
                    System.out.println("Thank You");
                    sc.close();
                    return;
                default:
                    System.out.println("Invalid Choice");
            }
        }
    }
}`,
      output: `1. Add Student
...
Enter choice: 1
Enter roll: 101
Enter name: Rahul
Enter marks: 85
Student Added`,
      explain: [
        'Student bundles roll, name, marks into one neat object.',
        'ArrayList<Student> resizes automatically every time list.add(...) runs.',
        'for (Student s : list) loops through every stored student for Display, Search, and Update (using boolean flags to handle missing roll numbers).',
        'Case 5 closes Scanner and returns from main() to exit the infinite while (true) loop.'
      ],
      memory: 'Student class + ArrayList<Student> + while(true) + switch(1..5).'
    },
    {
      num: 16,
      time: '4 min',
      question: 'A university wants to process student examination results for multiple students. Design a Java application using arrays, strings, loops and decision-making statements to identify the topper, class average and pass percentage.',
      easy: [
        'Read n students into two parallel arrays: String[] names = new String[n]; and int[] marks = new int[n];',
        'Inside the input loop, update total, track highest & topper index, and count pass++ whenever marks[i] >= 40.',
        'After the loop, cast to (double) BEFORE dividing so averages and percentages keep decimals!'
      ],
      cpp: 'Identical to C++! Remember (double)total / n avoids integer truncation.',
      diagram: {
        type: 'boxes',
        cols: 3,
        items: [
          { label: 'Topper', sub: 'if (marks[i] > highest) topper = i;', color: '#7c3aed' },
          { label: 'Class Average', sub: '(double) total / n', color: '#2563eb' },
          { label: 'Pass Percentage', sub: '(double) pass / n * 100', color: '#16a34a' }
        ],
        caption: 'All three formulas run in a single loop over n students.'
      },
      table: {
        title: 'Key Formulas',
        headers: ['Metric', 'Formula'],
        rows: [
          ['Class Average', '(double) total / n'],
          ['Pass Percentage', '(double) pass / n * 100'],
          ['Topper', 'names[topper] where marks[topper] is highest']
        ]
      },
      syntax: `String[] names = new String[n];
int[] marks = new int[n];
double average = (double) total / n;
double percentage = (double) pass / n * 100;`,
      filename: 'StudentResult.java',
      code: `import java.util.Scanner;

public class StudentResult {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter number of students: ");
        int n = sc.nextInt();

        String[] names = new String[n];
        int[] marks = new int[n];

        int total = 0, pass = 0;
        int highest = -1, topper = 0;

        for (int i = 0; i < n; i++) {
            System.out.print("Enter student name: ");
            names[i] = sc.next();
            System.out.print("Enter marks: ");
            marks[i] = sc.nextInt();

            total += marks[i];

            if (marks[i] > highest) {
                highest = marks[i];
                topper = i;
            }
            if (marks[i] >= 40) {
                pass++;
            }
        }

        double average = (double) total / n;
        double percentage = (double) pass / n * 100;

        System.out.println("\\n--- Student Result ---");
        System.out.println("Topper: " + names[topper]);
        System.out.println("Highest Marks: " + highest);
        System.out.println("Class Average: " + average);
        System.out.println("Pass Percentage: " + percentage + "%");
        sc.close();
    }
}`,
      output: `--- Student Result ---
Topper: Priya
Highest Marks: 95
Class Average: 80.0
Pass Percentage: 100.0%`,
      explain: [
        'names[i] and marks[i] stay aligned by the same index i.',
        'highest starts at -1 so even a student scoring 0 becomes the initial topper.',
        'Casting (double) prevents integer division when computing average and pass percentage.'
      ],
      memory: 'Two parallel arrays + highest/topper tracker + (double) cast before dividing!'
    }
  ]
});
