window.JAVA_GUIDE.units.push({
  id: 'u3',
  shortTitle: 'Unit 3',
  title: 'Unit 3 – Advanced OOP, Exception Handling and File I/O',
  color: '#0891b2',
  questions: [
    {
      num: 1,
      time: '4 min',
      question: 'Analyze the importance of packages in Java application development. Design a package structure for a banking application containing account, transaction and customer-related classes.',
      easy: [
        'A package is simply a FOLDER that groups related Java classes and interfaces together.',
        'Why packages matter (SPPU 5-mark points): (1) organizes big projects, (2) avoids class name conflicts, (3) improves code reuse, (4) gives access control, (5) makes maintenance easy.',
        'Two keywords: package (puts a class into a folder — MUST be line 1!) and import (uses a class from another folder).'
      ],
      cpp: 'Think of a Java package as a C++ namespace PLUS a real folder on disk.',
      diagram: {
        type: 'tree',
        root: 'BankingApplication/',
        branches: [
          { label: 'account/', color: '#2563eb', children: ['SavingsAccount.java', 'CurrentAccount.java'] },
          { label: 'transaction/', color: '#0891b2', children: ['Deposit.java', 'Withdrawal.java'] },
          { label: 'customer/', color: '#16a34a', children: ['Customer.java', 'CustomerDetails.java'] }
        ],
        caption: 'Draw this exact folder tree in your SPPU answer!'
      },
      table: {
        title: 'Two Essential Package Keywords',
        headers: ['Keyword', 'Where Written', 'Purpose'],
        rows: [
          ['package', 'Very FIRST line of file', 'Declares which package the class belongs to'],
          ['import', 'Right after package line', 'Brings in classes from another package']
        ]
      },
      syntax: `package folderName;            // Line 1 of file
import folderName.ClassName;   // Use class in another file`,
      filename: 'SavingsAccount.java + Main.java',
      code: `// File 1: account/SavingsAccount.java
package account;

public class SavingsAccount {
    public void display() {
        System.out.println("Savings Account");
    }
}

// File 2: Main.java
import account.SavingsAccount;

class Main {
    public static void main(String[] args) {
        SavingsAccount s = new SavingsAccount();
        s.display();
    }
}`,
      output: `Savings Account`,
      explain: [
        'package account; places SavingsAccount inside the account folder.',
        'Both the class and display() must be public so Main can access them from outside.',
        'import account.SavingsAccount; lets Main create and use the object.'
      ],
      memory: 'package = put into folder (line 1). import = borrow from folder. Conclusion: packages keep large Java apps clean and conflict-free.'
    },
    {
      num: 2,
      time: '3 min',
      question: 'Evaluate how CLASSPATH influences Java compilation and execution. Analyze the problems that may arise when required packages are not included in the classpath.',
      easy: [
        'CLASSPATH is a path setting (environment variable or -cp flag) that tells Java WHERE to search for compiled .class files and packages.',
        'During compilation: javac uses CLASSPATH to locate classes you import.',
        'During execution: JVM uses CLASSPATH to load classes needed to run your program.',
        'If CLASSPATH is missing or wrong, Java fails because it literally cannot find your files!'
      ],
      cpp: 'Just like -I (include path) and -L (library path) when compiling C++ with g++!',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Java Program', sub: 'Uses packages / JARs', color: '#64748b' },
          { label: 'CLASSPATH (-cp)', sub: 'Tells WHERE to search', color: '#0891b2' },
          { label: 'javac & JVM', sub: 'Loads .class files', color: '#2563eb' },
          { label: 'Missing? ERROR!', sub: 'package missing / ClassNotFound', color: '#dc2626' }
        ],
        caption: 'Dot (.) means "search inside the current folder".'
      },
      table: {
        title: 'What Goes Wrong When CLASSPATH Is Wrong',
        headers: ['Stage', 'Error You Get', 'Simple Reason'],
        rows: [
          ['Compilation (javac)', 'error: package college does not exist', 'Compiler cannot find the package folder'],
          ['Execution (java)', 'ClassNotFoundException', 'JVM cannot locate the .class file'],
          ['External Libraries', 'Library classes fail to load', 'JAR file path not added to -cp']
        ]
      },
      syntax: `javac -cp . Main.java     // compile using current folder
java -cp . Main           // run using current folder
// With JAR:  java -cp ".;myLib.jar" Main`,
      memory: 'CLASSPATH = Google Maps for javac & JVM. Wrong path → compile error "package does not exist" or runtime ClassNotFoundException.'
    },
    {
      num: 3,
      time: '4 min',
      question: 'Develop a Java program demonstrating the use of a static nested class to access static members of its outer class. Analyze its advantages over a regular inner class.',
      easy: [
        'A nested class is simply a class written INSIDE another class.',
        'A static nested class has the static keyword. It belongs to the OUTER CLASS (not an object).',
        'You create it directly with new Bank.Account() — NO need to create a Bank object first!',
        'It can directly access static variables and methods of the outer class.'
      ],
      cpp: 'Similar to a nested class inside a class in C++, used to group closely related helper types together.',
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'Static Nested Class', sub: 'new Bank.Account()  (NO outer object needed!)', color: '#16a34a' },
          { label: 'Regular Inner Class', sub: 'new Bank().new Account()  (needs outer object)', color: '#64748b' }
        ],
        caption: 'Biggest advantage: zero unnecessary outer-class object dependency!'
      },
      table: {
        title: 'Advantages Over Regular Inner Class',
        headers: ['Point', 'Why It Helps'],
        rows: [
          ['No outer object needed', 'Saves memory & simpler syntax'],
          ['Less dependency', 'Does not hold hidden reference to outer instance'],
          ['Clean grouping', 'Keeps helper class logically inside outer class'],
          ['Direct static access', 'Reads outer static variables directly']
        ]
      },
      syntax: `class Outer {
    static String x = "Hi";
    static class Inner { void show() { System.out.println(x); } }
}
Outer.Inner obj = new Outer.Inner();`,
      filename: 'StaticNestedDemo.java',
      code: `class Bank {
    static String bankName = "SBI";

    static class Account {
        void display() {
            System.out.println("Bank: " + bankName);
        }
    }
}

class Main {
    public static void main(String[] args) {
        Bank.Account a = new Bank.Account(); // no Bank object needed!
        a.display();
    }
}`,
      output: `Bank: SBI`,
      explain: [
        'static class Account lives inside Bank.',
        'Because bankName is also static, Account reads it directly.',
        'Main creates Bank.Account directly without writing new Bank().'
      ],
      memory: 'Static nested class = class-level helper. Syntax: Outer.Inner obj = new Outer.Inner();'
    },
    {
      num: 4,
      time: '4 min',
      question: 'Compare static nested classes, local inner classes and anonymous inner classes. Design suitable application scenarios where each type would be useful.',
      easy: [
        'Static nested class = written inside a class with the keyword static (no outer object needed).',
        'Local inner class = written inside a METHOD or block (exists only while that method runs).',
        'Anonymous inner class = a class with NO name, created on the spot for ONE-TIME use (like handling a button click).'
      ],
      cpp: 'An anonymous inner class is like a quick one-off helper object/lambda before Java 8 added -> lambdas.',
      diagram: {
        type: 'boxes',
        cols: 3,
        items: [
          { label: 'Static Nested', sub: 'Inside class (with static)\ne.g. Bank.Account', color: '#2563eb' },
          { label: 'Local Inner', sub: 'Inside a method\ne.g. temporary helper', color: '#0891b2' },
          { label: 'Anonymous Inner', sub: 'No name (1-time use)\ne.g. GUI button click', color: '#7c3aed' }
        ],
        caption: 'Where each lives: Class → Method → One-line expression.'
      },
      table: {
        title: 'Comparison Table (Full 5-Mark SPPU Answer)',
        headers: ['Feature', 'Static Nested Class', 'Local Inner Class', 'Anonymous Inner Class'],
        rows: [
          ['Where declared?', 'Inside class using static', 'Inside a method/block', 'Created inline with no name'],
          ['Outer object needed?', 'No', 'Yes (if inside non-static method)', 'Depends on context'],
          ['Has a name?', 'Yes', 'Yes', 'No'],
          ['Outer access', 'Only static outer members', 'Outer + final/effectively final local vars', 'Outer + final/effectively final local vars'],
          ['Best scenario', 'Grouping related class (Bank.Account)', 'Small helper used inside 1 method', 'One-time event/button listener']
        ]
      },
      syntax: `// Anonymous inner class (classic 1-time use)
Runnable r = new Runnable() {
    public void run() { System.out.println("Hi"); }
};`,
      memory: 'Static = inside class. Local = inside method. Anonymous = NO name, one-time use!'
    },
    {
      num: 5,
      time: '4 min',
      question: 'Analyze the differences between checked and unchecked exceptions. Evaluate their impact on application reliability with suitable programming examples.',
      easy: [
        'An exception is a runtime problem that interrupts normal program flow (like divide by zero or missing file).',
        'Checked exception: compiler FORCES you to handle it (try-catch) or declare it (throws). Usually caused by external issues (file missing, DB down). Example: IOException, SQLException.',
        'Unchecked exception: compiler does NOT force handling. Usually caused by programmer bugs (dividing by 0, null object, bad array index). Example: ArithmeticException, NullPointerException.',
        'Impact on reliability: both prevent sudden crashes when handled cleanly — checked prepares you for expected failures, unchecked catches bugs!'
      ],
      cpp: 'C++ does NOT have checked exceptions — Java forces you to think about risky I/O/DB errors before the program even compiles!',
      diagram: {
        type: 'tree',
        root: 'Throwable',
        branches: [
          { label: 'Exception (Checked)', color: '#d97706', children: ['IOException', 'SQLException', 'Compiler CHECKS!'] },
          { label: 'RuntimeException (Unchecked)', color: '#dc2626', children: ['ArithmeticException', 'NullPointerException', 'Compiler ignores'] },
          { label: 'Error (Serious JVM)', color: '#64748b', children: ['OutOfMemoryError', 'StackOverflowError'] }
        ],
        caption: 'Easy rule: RuntimeException and its children = Unchecked. Other Exceptions = Checked.'
      },
      table: {
        title: 'Checked vs Unchecked Exceptions',
        headers: ['Feature', 'Checked Exception', 'Unchecked Exception'],
        rows: [
          ['Checked by compiler?', 'Yes', 'No'],
          ['Handling mandatory?', 'Yes (try-catch or throws)', 'No'],
          ['Usual cause', 'External factors (files, DB, network)', 'Programming mistakes'],
          ['Examples', 'IOException, SQLException', 'ArithmeticException, NullPointerException']
        ]
      },
      syntax: `try {
    // risky code
} catch (IOException e) {
    System.out.println("Handled!");
}`,
      filename: 'ExceptionTypes.java',
      code: `import java.io.*;

class Main {
    public static void main(String[] args) {
        // 1. Checked Exception (compiler forces try-catch)
        try {
            FileReader f = new FileReader("data.txt");
            System.out.println("File opened");
            f.close();
        } catch (IOException e) {
            System.out.println("File error");
        }

        // 2. Unchecked Exception (not forced by compiler)
        try {
            int a = 10 / 0;
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        }
    }
}`,
      output: `File error
Cannot divide by zero`,
      explain: [
        'Without try-catch (or throws), FileReader will NOT even compile — that proves IOException is checked.',
        '10 / 0 compiles fine and crashes only at runtime unless caught — that proves ArithmeticException is unchecked.'
      ],
      memory: 'Checked = Compiler checks (IOException). Unchecked = Runtime bug (ArithmeticException). Both boost reliability!'
    },
    {
      num: 6,
      time: '4 min',
      question: 'Develop a Java program demonstrating multiple catch blocks, nested try blocks and the finally block. Analyze the order of execution when an exception occurs.',
      easy: [
        'try = wraps risky code. catch = handles a specific error. finally = ALWAYS runs (exception or not!).',
        'Multiple catch blocks let you handle different error types separately. Rule: put specific catches FIRST, general Exception LAST.',
        'Nested try = one try block inside another try block. If the inner catch handles its own error, the outer try continues normally!'
      ],
      cpp: 'C++ has try-catch, but NO finally block (Java uses finally to clean up files/locks!).',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Outer try', sub: 'prints "Outer try"', color: '#2563eb' },
          { label: 'Inner try (10/0)', sub: '→ Inner catch handles it', color: '#d97706' },
          { label: 'Outer continues', sub: 'arr[5] → Outer catch', color: '#dc2626' },
          { label: 'finally block', sub: 'ALWAYS executes!', color: '#16a34a' },
          { label: 'Program ended', sub: 'Normal flow resumes', color: '#64748b' }
        ],
        caption: 'Inner catch swallows the first error so outer try keeps running to arr[5]!'
      },
      syntax: `try {
    try { /* inner risky */ } catch (ArithmeticException e) { ... }
    /* more risky code */
} catch (ArithmeticException e) { ... }
  catch (ArrayIndexOutOfBoundsException e) { ... }
finally { /* ALWAYS runs */ }`,
      filename: 'NestedTryDemo.java',
      code: `class Main {
    public static void main(String[] args) {
        try {
            System.out.println("Outer try");

            try {
                int a = 10 / 0;
            } catch (ArithmeticException e) {
                System.out.println("Inner catch");
            }

            int[] arr = {10, 20};
            System.out.println(arr[5]); // out of bounds!
        } catch (ArithmeticException e) {
            System.out.println("Arithmetic error");
        } catch (ArrayIndexOutOfBoundsException e) {
            System.out.println("Array error");
        } finally {
            System.out.println("Finally block");
        }

        System.out.println("Program ended");
    }
}`,
      output: `Outer try
Inner catch
Array error
Finally block
Program ended`,
      explain: [
        '1. Outer try starts and prints "Outer try".',
        '2. Inner try triggers 10/0; Inner catch handles it.',
        '3. Execution resumes in Outer try and hits arr[5] (invalid index).',
        '4. Matching outer catch (ArrayIndexOutOfBoundsException) runs.',
        '5. finally ALWAYS runs, then "Program ended" prints.'
      ],
      memory: 'try (risky) → catch (handle, specific first!) → finally (ALWAYS runs!).'
    },
    {
      num: 7,
      time: '3 min',
      question: "Evaluate the use of throw and throws keywords in exception handling. Develop a program that validates a user's age and throws an exception for invalid input.",
      easy: [
        'throw (no s) = actually CREATES & RAISES an exception object inside a method.',
        'throws (with s) = WARNS/DECLARES in the method header that this method might throw an exception.',
        'Easy memory trick: throw throws it; throws warns about it!'
      ],
      cpp: 'C++ has throw, just like Java — Java adds throws in the method signature for checked exceptions.',
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'throw (inside body)', sub: 'throw new Exception("Invalid age");', color: '#dc2626' },
          { label: 'throws (method header)', sub: 'void checkAge(int age) throws Exception', color: '#0891b2' }
        ],
        caption: 'Remember the "s": throws = Signature (header). throw = Trigger (body).'
      },
      table: {
        title: 'throw vs throws',
        headers: ['Feature', 'throw', 'throws'],
        rows: [
          ['Purpose', 'Explicitly throws an exception', 'Declares possible exceptions'],
          ['Location', 'Inside method body', 'In method declaration (header)'],
          ['Followed by', 'An exception object (new ...)', 'Exception class name(s)']
        ]
      },
      syntax: `void method() throws Exception {
    if (bad) throw new Exception("Error message");
}`,
      filename: 'AgeCheck.java',
      code: `class Main {
    static void checkAge(int age) throws Exception {
        if (age < 18) {
            throw new Exception("Invalid age");
        }
        System.out.println("Eligible");
    }

    public static void main(String[] args) {
        try {
            checkAge(16);
        } catch (Exception e) {
            System.out.println(e.getMessage());
        }
    }
}`,
      output: `Invalid age`,
      explain: [
        'throws Exception warns main() that checkAge() may fail.',
        'Because 16 < 18, throw new Exception("Invalid age") stops checkAge() and jumps to catch.',
        'e.getMessage() prints the custom error text.'
      ],
      memory: 'throw = Trigger inside body (object). throws = Tell caller in header (class name).'
    },
    {
      num: 8,
      time: '4 min',
      question: 'Design a Java application that implements a custom exception named InsufficientBalanceException for handling invalid withdrawal transactions in a banking system.',
      easy: [
        'A custom exception is your OWN error class built for a specific app rule (like low bank balance).',
        'To create one: make a class that extends Exception, and add a constructor calling super(msg).',
        'Then use throw new InsufficientBalanceException("...") when amount > balance, and catch it in main()!'
      ],
      cpp: 'Exact same idea as inheriting from std::exception in C++ — just extends Exception + super(msg)!',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'class ... extends Exception', sub: 'super(msg);', color: '#0891b2' },
          { label: 'withdraw(7000)', sub: '7000 > 5000?', color: '#d97706' },
          { label: 'throw new Insufficient...', sub: 'caught in main()', color: '#dc2626' }
        ],
        caption: 'Every custom exception in Java follows this exact 3-line template!'
      },
      syntax: `class MyException extends Exception {
    MyException(String msg) { super(msg); }
}`,
      filename: 'BankCustomEx.java',
      code: `class InsufficientBalanceException extends Exception {
    InsufficientBalanceException(String msg) {
        super(msg); // stores error message inside Exception
    }
}

class Bank {
    double balance = 5000;

    void withdraw(double amount) throws InsufficientBalanceException {
        if (amount > balance) {
            throw new InsufficientBalanceException("Insufficient balance!");
        }
        balance -= amount;
        System.out.println("Remaining Balance: " + balance);
    }
}

class Main {
    public static void main(String[] args) {
        Bank b = new Bank();
        try {
            b.withdraw(7000);
        } catch (InsufficientBalanceException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
      output: `Insufficient balance!`,
      explain: [
        'extends Exception makes it a custom CHECKED exception.',
        'super(msg) passes the message to parent Exception so e.getMessage() works.',
        'withdraw() declares throws InsufficientBalanceException and raises it if balance is too low.'
      ],
      memory: 'Custom exception = extends Exception + constructor calling super(msg).'
    },
    {
      num: 9,
      time: '3 min',
      question: 'Analyze the importance of exception-handling best practices. Redesign a program that uses multiple generic catch blocks into a more appropriate exception-handling structure.',
      easy: [
        'Catching generic Exception hides what actually went wrong and prints vague messages like "Error".',
        'Best practices (write 5 bullets for 5 marks!): (1) catch SPECIFIC exceptions first, (2) keep try block small, (3) give clear messages, (4) avoid empty catch {}, (5) close files/DB using finally or try-with-resources.'
      ],
      cpp: 'Never write catch (...) {} silently in C++; never write catch (Exception e) {} silently in Java!',
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'Bad: catch (Exception e)', sub: 'Prints vague "Error", hides real bug', color: '#dc2626' },
          { label: 'Good: Specific Catches', sub: 'ArithmeticException + NullPointerException', color: '#16a34a' }
        ],
        caption: 'Always handle each error type clearly based on its real cause.'
      },
      syntax: `try {
    // minimal risky code
} catch (ArithmeticException e) {
    System.out.println("Cannot divide by zero");
} catch (NullPointerException e) {
    System.out.println("Null value found");
}`,
      filename: 'ImprovedException.java',
      code: `// Improved structure (specific catch blocks)
class Main {
    public static void main(String[] args) {
        try {
            int a = 10 / 0;
        } catch (ArithmeticException e) {
            System.out.println("Cannot divide by zero");
        } catch (NullPointerException e) {
            System.out.println("Null value found");
        }
    }
}`,
      extraCodeTitle: 'Compare With Poor Code (Generic Catch)',
      extraFilename: 'PoorException.java',
      extraCode: `try {
    int a = 10 / 0;
} catch (Exception e) {
    System.out.println("Error"); // vague, hides root cause!
}`,
      output: `Cannot divide by zero`,
      explain: [
        'Specific catch blocks separate different failure causes.',
        'Clear error messages make debugging much faster and improve reliability.'
      ],
      memory: '5 best practices: Specific catch • Small try • Clear message • No empty catch • Close resources.'
    },
    {
      num: 10,
      time: '3 min',
      question: 'Compare byte streams and character streams in Java. Evaluate their suitability for processing images, audio files and text documents.',
      easy: [
        'Byte streams read/write raw 8-bit BYTES. Use them for BINARY files (images, audio, video, PDFs). Classes: FileInputStream, FileOutputStream.',
        'Character streams read/write 16-bit Unicode CHARACTERS (with encoding). Use them for TEXT files (.txt, .csv, logs). Classes: FileReader, FileWriter.'
      ],
      cpp: 'Like binary mode (ios::binary) vs normal text mode in C++ fstream.',
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'Byte Streams (8-bit)', sub: 'Images, Audio, Video, PDF\nFileInputStream / FileOutputStream', color: '#2563eb' },
          { label: 'Character Streams (16-bit)', sub: 'Text Docs (.txt, .csv)\nFileReader / FileWriter', color: '#16a34a' }
        ],
        caption: 'Easy rule: Stream = Binary bytes. Reader/Writer = Text characters.'
      },
      table: {
        title: 'Byte Streams vs Character Streams',
        headers: ['Feature', 'Byte Streams', 'Character Streams'],
        rows: [
          ['Unit of Data', '8-bit bytes', '16-bit Unicode characters'],
          ['Best For', 'Images, audio, video, PDF', 'Text documents (.txt, .csv)'],
          ['Encoding Conversion?', 'No', 'Yes (handles character encoding)'],
          ['Read / Write Classes', 'FileInputStream / FileOutputStream', 'FileReader / FileWriter']
        ]
      },
      syntax: `// Binary:  FileInputStream in = new FileInputStream("a.jpg");
// Text:    FileReader fr = new FileReader("notes.txt");`,
      memory: 'Ends in Stream = BYTES (images/audio/video). Ends in Reader/Writer = CHARS (text).'
    },
    {
      num: 11,
      time: '4 min',
      question: 'Develop a Java program using FileInputStream and FileOutputStream to copy a binary file. Ensure that the program handles file-related exceptions appropriately.',
      easy: [
        'Open source file with FileInputStream and destination file with FileOutputStream.',
        'Loop reading ONE byte at a time until read() returns -1 (end of file).',
        'Write each byte to destination using out.write(data).',
        'Use try-with-resources so Java AUTOMATICALLY closes both files even if an error occurs!'
      ],
      cpp: 'Exact same loop idea as reading bytes until EOF — Java signals EOF with -1.',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'source.jpg', sub: 'FileInputStream', color: '#2563eb' },
          { label: 'in.read() != -1', sub: 'Reads 1 byte at a time', color: '#0891b2' },
          { label: 'out.write(data)', sub: 'Writes exact byte', color: '#16a34a' },
          { label: 'copy.jpg', sub: 'FileOutputStream', color: '#7c3aed' }
        ],
        caption: 'Byte streams copy binary data bit-for-bit without corrupting images/audio.'
      },
      syntax: `try (FileInputStream in = new FileInputStream("source.jpg");
     FileOutputStream out = new FileOutputStream("copy.jpg")) {
    int data;
    while ((data = in.read()) != -1) out.write(data);
} catch (IOException e) { ... }`,
      filename: 'CopyBinary.java',
      code: `import java.io.*;

class Main {
    public static void main(String[] args) {
        try (
            FileInputStream in = new FileInputStream("source.jpg");
            FileOutputStream out = new FileOutputStream("copy.jpg")
        ) {
            int data;
            while ((data = in.read()) != -1) {
                out.write(data);
            }
            System.out.println("File copied successfully");
        } catch (IOException e) {
            System.out.println("File error: " + e.getMessage());
        }
    }
}`,
      output: `File copied successfully`,
      explain: [
        'read() returns an int (0..255), or -1 when the file ends.',
        'write(data) saves that exact byte to copy.jpg.',
        'try (...) is try-with-resources: it automatically closes both in and out even if an IOException occurs.'
      ],
      memory: 'while ((data = in.read()) != -1) out.write(data); — -1 means End Of File!'
    },
    {
      num: 12,
      time: '4 min',
      question: 'Develop a Java application using FileReader and FileWriter to read a text file, count the number of characters, words and lines, and display the results.',
      easy: [
        'Write sample text using FileWriter("data.txt").',
        'Wrap FileReader inside BufferedReader so you can read one FULL LINE at a time with readLine() (until null!).',
        'For each line: lines++, characters += line.length(), and split trimmed line by "\\\\s+" to count words.'
      ],
      cpp: 'Similar to std::getline(file, line) in C++. End of file for readLine() is null!',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'FileWriter', sub: 'Writes data.txt', color: '#2563eb' },
          { label: 'BufferedReader', sub: 'wraps FileReader', color: '#0891b2' },
          { label: 'readLine() != null', sub: 'lines++, chars, words', color: '#16a34a' }
        ],
        caption: 'Double backslash "\\\\s+" matches 1 or more spaces inside a Java string!'
      },
      syntax: `BufferedReader br = new BufferedReader(new FileReader("data.txt"));
String line;
while ((line = br.readLine()) != null) {
    lines++;
    chars += line.length();
    if (!line.trim().isEmpty()) words += line.trim().split("\\\\s+").length;
}`,
      filename: 'CountFile.java',
      code: `import java.io.*;

class Main {
    public static void main(String[] args) {
        int characters = 0, words = 0, lines = 0;

        try {
            FileWriter fw = new FileWriter("data.txt");
            fw.write("Hello Java\\nWelcome to Programming");
            fw.close();

            BufferedReader br = new BufferedReader(new FileReader("data.txt"));
            String line;

            while ((line = br.readLine()) != null) {
                lines++;
                characters += line.length();

                String trimmed = line.trim();
                if (!trimmed.isEmpty()) {
                    words += trimmed.split("\\s+").length;
                }
            }
            br.close();

            System.out.println("Characters: " + characters);
            System.out.println("Words: " + words);
            System.out.println("Lines: " + lines);
        } catch (IOException e) {
            System.out.println("File error");
        }
    }
}`,
      output: `Characters: 32
Words: 5
Lines: 2`,
      explain: [
        '"Hello Java" = 10 chars, 2 words. "Welcome to Programming" = 22 chars, 3 words.',
        'Total = 32 characters (excluding newline), 5 words, 2 lines.',
        'if (!trimmed.isEmpty()) ensures blank lines are not wrongly counted as 1 word.'
      ],
      memory: 'readLine() ends at null. Count: lines++, line.length(), trim().split("\\\\s+").length.'
    },
    {
      num: 13,
      time: '3 min',
      question: 'Evaluate the advantages of BufferedInputStream and BufferedReader over unbuffered stream classes. Design a program to demonstrate buffered file reading.',
      easy: [
        'Reading 1 byte/char at a time straight from disk is SLOW because every call hits the OS/disk.',
        'Buffered streams store a big chunk of data in RAM first (a buffer), then serve reads from memory — WAY faster!',
        'BufferedInputStream = buffered bytes (images/audio). BufferedReader = buffered text (adds handy readLine()!).'
      ],
      cpp: 'Like carrying a whole tray of cups instead of walking to the kitchen 1 cup at a time!',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Hard Disk File', sub: 'Slow access', color: '#dc2626' },
          { label: 'RAM Buffer', sub: 'Reads big chunk once', color: '#0891b2' },
          { label: 'Java Program', sub: 'Fast read() / readLine()', color: '#16a34a' }
        ],
        caption: 'Fewer disk trips = much faster reading for large files!'
      },
      table: {
        title: 'BufferedInputStream vs BufferedReader',
        headers: ['Feature', 'BufferedInputStream', 'BufferedReader'],
        rows: [
          ['Data Type', 'Binary bytes', 'Text characters'],
          ['Best For', 'Images, audio, video', 'Text files'],
          ['Key Method', 'read() (bytes)', 'readLine() (full line)']
        ]
      },
      syntax: `BufferedReader br = new BufferedReader(new FileReader("data.txt"));
// For binary:
BufferedInputStream bis = new BufferedInputStream(new FileInputStream("a.jpg"));`,
      filename: 'BufferedDemo.java',
      code: `import java.io.*;

class Main {
    public static void main(String[] args) {
        try (BufferedReader br = new BufferedReader(new FileReader("data.txt"))) {
            String line;
            while ((line = br.readLine()) != null) {
                System.out.println(line);
            }
        } catch (IOException e) {
            System.out.println("File error");
        }
    }
}`,
      output: `Hello Java
Welcome to Programming`,
      explain: [
        'BufferedReader wraps FileReader to buffer characters in memory.',
        'readLine() reads an entire line in one clean call until null.'
      ],
      memory: 'Buffer = RAM tray reducing disk trips → faster I/O! BufferedReader also gives readLine().'
    },
    {
      num: 14,
      time: '3 min',
      question: 'Analyze the differences between reading and writing text files and binary files. Recommend appropriate Java stream classes for a document management application.',
      easy: [
        'Text files store human-readable characters (editable in Notepad): use Character streams.',
        'Binary files store raw bytes (images, PDFs, audio, video): use Byte streams.',
        'For a document management app: use BufferedReader/BufferedWriter for text docs, and BufferedInputStream/BufferedOutputStream (wrapping FileInputStream/FileOutputStream) for PDFs and images!'
      ],
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'Text Docs (.txt, .csv)', sub: 'FileReader/Writer + Buffered', color: '#16a34a' },
          { label: 'Binary Docs (PDF, JPG, MP4)', sub: 'FileInput/OutputStream + Buffered', color: '#2563eb' }
        ],
        caption: 'Add Buffered wrapper for large files in a real document management system.'
      },
      table: {
        title: 'Recommended Stream Classes (Easy 5-Mark Table)',
        headers: ['Operation', 'Text Files', 'Binary Files'],
        rows: [
          ['Read', 'FileReader', 'FileInputStream'],
          ['Write', 'FileWriter', 'FileOutputStream'],
          ['Fast Buffered Read', 'BufferedReader', 'BufferedInputStream'],
          ['Fast Buffered Write', 'BufferedWriter', 'BufferedOutputStream']
        ]
      },
      syntax: `// Text:   new BufferedReader(new FileReader("doc.txt"))
// Binary: new BufferedInputStream(new FileInputStream("doc.pdf"))`,
      memory: 'Text = Reader/Writer. Binary = InputStream/OutputStream. Large files = add Buffered!'
    },
    {
      num: 15,
      time: '4 min',
      question: 'Design a Java program that stores student records in a text file and retrieves them later. Include suitable exception handling for file-not-found and input/output errors.',
      easy: [
        'Write student records as simple lines ("101,Rahul,85\\n") using FileWriter.',
        'Read them back line-by-line using BufferedReader + FileReader.',
        'Catch FileNotFoundException FIRST, then IOException SECOND (because FileNotFoundException is a CHILD of IOException — reversing them causes a compile error!).'
      ],
      diagram: {
        type: 'flow',
        steps: [
          { label: 'FileWriter', sub: 'Saves student.txt', color: '#2563eb' },
          { label: 'BufferedReader', sub: 'Reads each line back', color: '#16a34a' },
          { label: 'catch FileNotFound', sub: 'Child FIRST!', color: '#d97706' },
          { label: 'catch IOException', sub: 'Parent SECOND!', color: '#dc2626' }
        ],
        caption: 'Child exception MUST always be caught before its parent exception.'
      },
      syntax: `try { /* FileWriter then BufferedReader */ }
catch (FileNotFoundException e) { ... }  // FIRST
catch (IOException e) { ... }            // SECOND`,
      filename: 'StudentFileIO.java',
      code: `import java.io.*;

class Main {
    public static void main(String[] args) {
        try {
            // Store student records
            FileWriter fw = new FileWriter("student.txt");
            fw.write("101,Rahul,85\\n");
            fw.write("102,Priya,90\\n");
            fw.close();

            // Retrieve student records
            BufferedReader br = new BufferedReader(new FileReader("student.txt"));
            String line;
            while ((line = br.readLine()) != null) {
                System.out.println(line);
            }
            br.close();
        } catch (FileNotFoundException e) {
            System.out.println("File not found");
        } catch (IOException e) {
            System.out.println("Input/Output error");
        }
    }
}`,
      output: `101,Rahul,85
102,Priya,90`,
      explain: [
        'fw.write() stores records permanently on disk.',
        'br.readLine() reads records back even after closing/restarting.',
        'FileNotFoundException handles missing files; IOException handles other I/O problems.'
      ],
      memory: 'Write CSV lines with FileWriter → read with BufferedReader → catch FileNotFoundException BEFORE IOException!'
    },
    {
      num: 16,
      time: '5 min',
      question: 'A ticket booking application must prevent users from booking more seats than are available. Design a Java solution using a custom exception, packages and appropriate exception-handling mechanisms.',
      easy: [
        'This combines Unit 3 Q1 (packages) + Q7 (throw/throws) + Q8 (custom exception) in one neat mini-app!',
        '3 files: (1) exception/SeatNotAvailableException.java, (2) booking/Booking.java, (3) Main.java.',
        'Make classes, constructors, and bookSeats() public so they work cleanly across packages.'
      ],
      diagram: {
        type: 'tree',
        root: 'TicketBooking/',
        branches: [
          { label: 'exception/', color: '#dc2626', children: ['SeatNotAvailableException.java'] },
          { label: 'booking/', color: '#2563eb', children: ['Booking.java (availableSeats=10)'] },
          { label: 'Main.java', color: '#16a34a', children: ['try { b.bookSeats(12); }'] }
        ],
        caption: 'Requesting 12 seats when only 10 exist triggers SeatNotAvailableException!'
      },
      syntax: `// package exception;
public class SeatNotAvailableException extends Exception {
    public SeatNotAvailableException(String msg) { super(msg); }
}`,
      filename: '3 Files (exception, booking, Main)',
      code: `// 1. exception/SeatNotAvailableException.java
package exception;
public class SeatNotAvailableException extends Exception {
    public SeatNotAvailableException(String msg) {
        super(msg);
    }
}

// 2. booking/Booking.java
package booking;
import exception.SeatNotAvailableException;

public class Booking {
    int availableSeats = 10;

    public void bookSeats(int seats) throws SeatNotAvailableException {
        if (seats > availableSeats || seats <= 0) {
            throw new SeatNotAvailableException("Seats not available");
        }
        availableSeats -= seats;
        System.out.println("Booking successful");
        System.out.println("Remaining seats: " + availableSeats);
    }
}

// 3. Main.java
import booking.Booking;
import exception.SeatNotAvailableException;

class Main {
    public static void main(String[] args) {
        Booking b = new Booking();
        try {
            b.bookSeats(12);
        } catch (SeatNotAvailableException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
      output: `Seats not available`,
      explain: [
        'packages separate exception logic, booking logic, and Main cleanly.',
        'Validation checks both seats > availableSeats AND seats <= 0.',
        'throw stops invalid booking before modifying availableSeats.'
      ],
      memory: '3 files: exception (custom) + booking (validates & throws) + Main (try-catch).'
    }
  ]
});
