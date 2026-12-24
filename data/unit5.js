window.JAVA_GUIDE.units.push({
  id: 'u5',
  shortTitle: 'Unit 5',
  title: 'Unit 5 – Concurrency, Best Practices and Introduction to JDBC',
  color: '#16a34a',
  questions: [
    {
      num: 1,
      time: '4 min',
      question: 'Analyze the differences between extending the Thread class and implementing the Runnable interface. Develop a Java program to demonstrate both approaches for executing concurrent tasks.',
      easy: [
        'A thread is a lightweight unit of execution so multiple tasks can run concurrently.',
        'Way 1: class MyThread extends Thread (simple, BUT uses up Java\'s single inheritance!).',
        'Way 2: class MyRunnable implements Runnable (PREFERRED — you can still extend another class!). Pass it to new Thread(obj).',
        'CRITICAL TRAP: always call start() to spawn a new thread (calling run() directly runs on the main thread!).'
      ],
      cpp: 'Similar to std::thread in C++11 — Runnable is just the task you hand into new Thread(task).',
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'extends Thread', sub: 't1.start() • Uses up inheritance slot', color: '#d97706' },
          { label: 'implements Runnable (Preferred)', sub: 'new Thread(obj).start() • Flexible!', color: '#16a34a' }
        ],
        caption: 'Output order can change each run because threads execute independently.'
      },
      table: {
        title: 'Thread Class vs Runnable Interface',
        headers: ['Feature', 'Extending Thread', 'Implementing Runnable'],
        rows: [
          ['Keyword', 'extends Thread', 'implements Runnable'],
          ['Method to override', 'run()', 'run()'],
          ['How to start', 't.start()', 'new Thread(obj).start()'],
          ['Can extend another class?', 'No (single inheritance)', 'Yes!'],
          ['Recommended?', 'Only for very simple demos', 'Generally preferred']
        ]
      },
      syntax: `// 1: class MyT extends Thread { public void run() { ... } }  -> new MyT().start();
// 2: class MyR implements Runnable { public void run() { ... } } -> new Thread(new MyR()).start();`,
      filename: 'ThreadDemo.java',
      code: `// Approach 1: Extending Thread class
class MyThread extends Thread {
    public void run() {
        System.out.println("Thread class is running");
    }
}

// Approach 2: Implementing Runnable interface
class MyRunnable implements Runnable {
    public void run() {
        System.out.println("Runnable interface is running");
    }
}

public class Main {
    public static void main(String[] args) {
        MyThread t1 = new MyThread();

        MyRunnable obj = new MyRunnable();
        Thread t2 = new Thread(obj);

        t1.start();
        t2.start();
    }
}`,
      output: `Thread class is running
Runnable interface is running
(order may vary between runs)`,
      explain: [
        'run() holds the task; start() asks the JVM to run it on a separate thread.',
        'Runnable is preferred because Java supports multiple interfaces but only one superclass.'
      ],
      memory: 'Runnable is preferred (keeps inheritance free). Always call start(), NEVER run()!'
    },
    {
      num: 2,
      time: '4 min',
      question: 'Develop a Java program that creates three threads to print numbers, alphabets and special symbols concurrently. Analyze the execution order and explain why it may vary.',
      easy: [
        'Create 3 tiny Thread classes: NumberThread (1..3), AlphabetThread (\'A\'..\'C\'), SymbolThread ("@").',
        'Call t1.start(), t2.start(), t3.start() in main().',
        'Why order varies: the JVM/OS THREAD SCHEDULER decides which thread gets CPU time at any moment — exact order is NOT guaranteed!'
      ],
      diagram: {
        type: 'flow',
        steps: [
          { label: 't1: 1, 2, 3', sub: 'NumberThread', color: '#2563eb' },
          { label: 't2: A, B, C', sub: 'AlphabetThread', color: '#7c3aed' },
          { label: 't3: @, @, @', sub: 'SymbolThread', color: '#d97706' },
          { label: 'Thread Scheduler', sub: 'Mixed output each run!', color: '#16a34a' }
        ],
        caption: 'Concurrency runs threads independently; CPU switching causes varying output order.'
      },
      syntax: `t1.start();
t2.start();
t3.start();  // Scheduler picks CPU turn unpredictably`,
      filename: 'ThreeThreads.java',
      code: `class NumberThread extends Thread {
    public void run() {
        for (int i = 1; i <= 3; i++) System.out.println(i);
    }
}

class AlphabetThread extends Thread {
    public void run() {
        for (char ch = 'A'; ch <= 'C'; ch++) System.out.println(ch);
    }
}

class SymbolThread extends Thread {
    public void run() {
        for (int i = 1; i <= 3; i++) System.out.println("@");
    }
}

public class Main {
    public static void main(String[] args) {
        NumberThread t1 = new NumberThread();
        AlphabetThread t2 = new AlphabetThread();
        SymbolThread t3 = new SymbolThread();

        t1.start();
        t2.start();
        t3.start();
    }
}`,
      output: `1
A
@
2
B
@
3
C
@
(actual order may change every run)`,
      explain: [
        'Each thread prints its own sequence inside run().',
        'Because the thread scheduler switches CPU time between t1, t2, and t3 freely, output interleaves differently each run.'
      ],
      memory: '3 threads + start() + Thread Scheduler decides CPU time → order is NOT guaranteed.'
    },
    {
      num: 3,
      time: '4 min',
      question: 'Analyze the different states in the Java thread life cycle. Develop a program demonstrating thread creation, execution, waiting and termination.',
      easy: [
        'Every Java thread moves through 6 official Thread.State values:',
        'NEW (created) → RUNNABLE (started/running) ↔ BLOCKED / WAITING / TIMED_WAITING (paused) → TERMINATED (finished).'
      ],
      diagram: {
        type: 'flow',
        steps: [
          { label: 'NEW', sub: 'new MyThread()', color: '#64748b' },
          { label: 'RUNNABLE', sub: 't.start()', color: '#2563eb' },
          { label: 'BLOCKED/WAIT/TIMED', sub: 'lock / wait() / sleep()', color: '#d97706' },
          { label: 'RUNNABLE', sub: 'resumes CPU', color: '#2563eb' },
          { label: 'TERMINATED', sub: 'run() ends', color: '#16a34a' }
        ],
        caption: 'Draw this state diagram in SPPU — instant marks!'
      },
      table: {
        title: 'The 6 Java Thread Life-Cycle States',
        headers: ['State', 'Simple Meaning'],
        rows: [
          ['NEW', 'Thread created, start() not called yet'],
          ['RUNNABLE', 'Ready to run or currently running'],
          ['BLOCKED', 'Waiting to acquire a synchronized lock'],
          ['WAITING', 'Waiting indefinitely for notify() / join()'],
          ['TIMED_WAITING', 'Waiting for a fixed time (e.g. sleep(1000))'],
          ['TERMINATED', 'Finished run() execution']
        ]
      },
      syntax: `t.getState();        // returns current Thread.State
Thread.sleep(1000);  // TIMED_WAITING for 1 sec
t.join();            // main waits until t finishes`,
      filename: 'ThreadLifecycle.java',
      code: `class MyThread extends Thread {
    public void run() {
        System.out.println("Thread is running");
        try {
            Thread.sleep(1000); // TIMED_WAITING
        } catch (InterruptedException e) {
            System.out.println(e);
        }
        System.out.println("Thread completed");
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        MyThread t = new MyThread();
        System.out.println(t.getState()); // NEW

        t.start();
        System.out.println(t.getState()); // RUNNABLE

        t.join(); // main waits for t to finish
        System.out.println(t.getState()); // TERMINATED
    }
}`,
      output: `NEW
RUNNABLE
Thread is running
Thread completed
TERMINATED`,
      explain: [
        'new MyThread() → NEW.',
        't.start() → RUNNABLE.',
        'Thread.sleep(1000) pauses the thread in TIMED_WAITING.',
        't.join() waits until t finishes → TERMINATED.'
      ],
      memory: '6 states: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED. Key methods: start(), sleep(), join(), getState().'
    },
    {
      num: 4,
      time: '4 min',
      question: 'Evaluate the need for synchronization in multithreaded applications. Develop a Java program demonstrating a race condition while multiple threads access a shared bank account.',
      easy: [
        'Race condition = two threads read and change SHARED data at the same time, causing WRONG final results!',
        'Synchronization forces threads to take turns when touching shared data (one thread at a time).',
        'In our example: balance is 1000, both Thread 1 and Thread 2 try to withdraw 700. Both pass if (balance >= 700) before either updates balance!'
      ],
      diagram: {
        type: 'flow',
        steps: [
          { label: 'balance = 1000', sub: 'Shared by T1 & T2', color: '#64748b' },
          { label: 'T1 & T2 check >= 700', sub: 'BOTH see 1000 (True!)', color: '#d97706' },
          { label: 'sleep(100)', sub: 'Interleaves both threads', color: '#dc2626' },
          { label: 'WRONG balance!', sub: '300 (lost) or -400!', color: '#dc2626' }
        ],
        caption: 'No lock = both withdrawals slip past the balance check!'
      },
      table: {
        title: 'Without vs With Synchronization',
        headers: ['Without Synchronization', 'With Synchronization'],
        rows: [
          ['Threads edit shared data simultaneously', 'One thread at a time holds the lock'],
          ['Race conditions & wrong answers', 'Consistent, correct results'],
          ['Data inconsistency', 'Thread-safe updates']
        ]
      },
      syntax: `Thread t1 = new Thread(() -> account.withdraw(700), "Thread 1");
Thread t2 = new Thread(() -> account.withdraw(700), "Thread 2");`,
      filename: 'RaceCondition.java',
      code: `class BankAccount {
    int balance = 1000;

    void withdraw(int amount) { // NOT synchronized!
        if (balance >= amount) {
            System.out.println(Thread.currentThread().getName() + " is withdrawing");
            try {
                Thread.sleep(100);
            } catch (InterruptedException e) {
                System.out.println(e);
            }
            balance = balance - amount;
        }
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        BankAccount account = new BankAccount();

        Thread t1 = new Thread(() -> account.withdraw(700), "Thread 1");
        Thread t2 = new Thread(() -> account.withdraw(700), "Thread 2");

        t1.start();
        t2.start();
        t1.join();
        t2.join();

        System.out.println("Final Balance: " + account.balance);
    }
}`,
      output: `Thread 1 is withdrawing
Thread 2 is withdrawing
Final Balance: 300   (or -400 depending on thread timing!)`,
      explain: [
        'Both threads read balance = 1000 before either subtracts 700.',
        'So both print "is withdrawing" — giving EITHER 300 (lost update: both compute 1000 - 700) OR -400 (Thread 1 saves 300, then Thread 2 subtracts 700 from 300).',
        'Fixed in Q5 simply by adding the keyword synchronized!'
      ],
      memory: 'Race condition = both threads pass if(balance>=700) together → 300 (lost update) or -400!'
    },
    {
      num: 5,
      time: '4 min',
      question: 'Redesign the bank account program using the synchronized keyword to ensure thread-safe deposit and withdrawal operations. Justify how synchronization prevents inconsistent data.',
      easy: [
        'Simply add the keyword synchronized in front of withdraw() and deposit().',
        'Java attaches an invisible monitor LOCK to the BankAccount object.',
        'When Thread 1 enters withdraw(), it locks the object. Thread 2 MUST WAIT until Thread 1 finishes and releases the lock!',
        'Now Thread 2 checks the UPDATED balance (300 < 700) and correctly prints "Insufficient Balance".'
      ],
      cpp: 'Like wrapping a critical section with std::lock_guard<std::mutex> in C++ — except Java builds it right into the keyword synchronized!',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'T1 acquires lock', sub: 'Withdraws 700 → 300', color: '#16a34a' },
          { label: 'T2 waits outside', sub: 'Cannot enter yet', color: '#d97706' },
          { label: 'T1 releases lock', sub: 'T2 enters, sees 300 < 700', color: '#2563eb' },
          { label: 'Insufficient Balance', sub: 'Final Balance = 300 ✓', color: '#16a34a' }
        ],
        caption: 'Only ONE thread at a time can execute a synchronized method on the same object!'
      },
      syntax: `synchronized void withdraw(int amount) { ... }
synchronized void deposit(int amount) { ... }`,
      filename: 'SafeBank.java',
      code: `class BankAccount {
    int balance = 1000;

    synchronized void withdraw(int amount) {
        if (balance >= amount) {
            System.out.println(Thread.currentThread().getName() + " is withdrawing");
            balance = balance - amount;
            System.out.println("Balance: " + balance);
        } else {
            System.out.println("Insufficient Balance");
        }
    }

    synchronized void deposit(int amount) {
        balance = balance + amount;
        System.out.println("Deposited: " + amount);
        System.out.println("Balance: " + balance);
    }
}

public class Main {
    public static void main(String[] args) throws InterruptedException {
        BankAccount account = new BankAccount();

        Thread t1 = new Thread(() -> account.withdraw(700), "Thread 1");
        Thread t2 = new Thread(() -> account.withdraw(700), "Thread 2");

        t1.start();
        t2.start();
        t1.join();
        t2.join();

        System.out.println("Final Balance: " + account.balance);
    }
}`,
      output: `Thread 1 is withdrawing
Balance: 300
Insufficient Balance
Final Balance: 300`,
      explain: [
        'synchronized prevents both threads from entering withdraw() or deposit() on the same account at the same time.',
        'Second thread always sees the updated balance (300), guaranteeing thread safety.'
      ],
      memory: 'Add synchronized → object lock → 1 thread at a time → ZERO race condition!'
    },
    {
      num: 6,
      time: '4 min',
      question: 'Analyze the role of locks in Java concurrency. Compare the use of synchronized methods and explicit Lock mechanisms for controlling access to shared resources.',
      easy: [
        'A lock ensures only ONE thread enters a critical section at a time.',
        'synchronized = automatic, built-in, easy, releases lock automatically.',
        'Explicit Lock (ReentrantLock) = manual lock() / unlock(), supports tryLock() (won\'t wait forever!), more control.',
        'CRITICAL RULE: ALWAYS put lock.unlock() inside a finally block so the lock releases even if an exception occurs!'
      ],
      cpp: 'ReentrantLock is like std::mutex with manual lock()/try_lock()/unlock() in C++!',
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'synchronized', sub: 'Automatic lock/unlock • Simple • Built-in', color: '#2563eb' },
          { label: 'ReentrantLock', sub: 'lock()/unlock() in finally • tryLock() timeout', color: '#16a34a' }
        ],
        caption: 'Use synchronized for simple cases; ReentrantLock when you need tryLock() or extra control.'
      },
      table: {
        title: 'synchronized vs Explicit Lock (ReentrantLock)',
        headers: ['Feature', 'synchronized', 'Explicit Lock (ReentrantLock)'],
        rows: [
          ['Package', 'Built-in keyword', 'java.util.concurrent.locks'],
          ['Lock / Unlock', 'Automatic', 'Manual (lock() / unlock())'],
          ['Timeout / tryLock?', 'No', 'Yes (supports tryLock())'],
          ['Auto release on error?', 'Yes', 'Only if unlock() is in finally']
        ]
      },
      syntax: `ReentrantLock lock = new ReentrantLock();
lock.lock();
try { /* critical section */ }
finally { lock.unlock(); }`,
      filename: 'ExplicitLockDemo.java',
      code: `import java.util.concurrent.locks.ReentrantLock;

class BankAccount {
    int balance = 1000;
    ReentrantLock lock = new ReentrantLock();

    void withdraw(int amount) {
        lock.lock();
        try {
            if (balance >= amount) {
                balance = balance - amount;
                System.out.println("Balance: " + balance);
            }
        } finally {
            lock.unlock(); // ALWAYS in finally!
        }
    }
}`,
      explain: [
        'lock.lock() grabs the lock manually.',
        'finally guarantees lock.unlock() executes even if an exception occurs inside try.'
      ],
      memory: 'ReentrantLock = manual lock() + finally { unlock(); } + tryLock().'
    },
    {
      num: 7,
      time: '4 min',
      question: 'Develop a Java program demonstrating inter-thread communication using wait() and notify() in a producer-consumer scenario.',
      easy: [
        'Producer makes data. Consumer uses data. They take turns cleanly using a flag: boolean available = false;.',
        'wait() puts the current thread to sleep AND temporarily releases the lock!',
        'notify() wakes up a waiting thread on the same shared object.',
        'ALWAYS check wait() inside a while loop (NOT if) and inside synchronized!'
      ],
      cpp: 'Exact same idea as std::condition_variable::wait() and notify_one() in C++!',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Producer: produce(100)', sub: 'available = true → notify()', color: '#2563eb' },
          { label: 'Shared Object', sub: 'int data + boolean available', color: '#d97706' },
          { label: 'Consumer: consume()', sub: 'reads 100 → available = false → notify()', color: '#16a34a' }
        ],
        caption: 'wait() releases the lock while sleeping so the other thread can enter!'
      },
      syntax: `synchronized void produce(int v) throws InterruptedException {
    while (available) wait();
    data = v; available = true; notify();
}`,
      filename: 'ProducerConsumer.java',
      code: `class Shared {
    int data;
    boolean available = false;

    synchronized void produce(int value) throws InterruptedException {
        while (available) wait();   // wait until consumed
        data = value;
        System.out.println("Produced: " + data);
        available = true;
        notify();                   // wake consumer
    }

    synchronized void consume() throws InterruptedException {
        while (!available) wait();  // wait until produced
        System.out.println("Consumed: " + data);
        available = false;
        notify();                   // wake producer
    }
}

public class Main {
    public static void main(String[] args) {
        Shared obj = new Shared();

        Thread producer = new Thread(() -> {
            try { obj.produce(100); }
            catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        });

        Thread consumer = new Thread(() -> {
            try { obj.consume(); }
            catch (InterruptedException e) { Thread.currentThread().interrupt(); }
        });

        producer.start();
        consumer.start();
    }
}`,
      output: `Produced: 100
Consumed: 100`,
      explain: [
        'If consumer runs first, available is false so it calls wait() and releases the lock.',
        'Producer sets data = 100, flips available = true, and calls notify() to wake consumer.'
      ],
      memory: 'Producer: while(available) wait() → produce → notify(). Consumer: while(!available) wait() → consume → notify().'
    },
    {
      num: 8,
      time: '3 min',
      question: 'Evaluate the problems that may arise when wait() and notify() are used incorrectly. Suggest suitable programming practices to prevent thread communication errors.',
      easy: [
        '5 classic problems when wait()/notify() are misused: Deadlock, Missed notification, IllegalMonitorStateException, Wrong condition (using if instead of while), Starvation.',
        '5 golden rules to prevent them: (1) call inside synchronized, (2) use while (not if), (3) use notifyAll() for multiple threads, (4) handle InterruptedException, (5) synchronize on the SAME shared object!'
      ],
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: '5 Errors', sub: 'Deadlock • Missed notify • IllegalMonitorState • Wrong cond • Starvation', color: '#dc2626' },
          { label: '5 Best Practices', sub: 'synchronized • while loop • notifyAll() • catch Interrupted • same lock', color: '#16a34a' }
        ],
        caption: 'Using if instead of while risks proceeding even when the condition is still false!'
      },
      table: {
        title: 'Common Mistakes & Exact Fixes',
        headers: ['Problem', 'Simple Meaning', 'Fix'],
        rows: [
          ['IllegalMonitorStateException', 'Called wait()/notify() outside synchronized', 'Always call inside synchronized'],
          ['Wrong condition / spurious wakeup', 'Thread continues with false condition', 'Use while (!cond) instead of if'],
          ['Missed notification', 'notify() ran before wait() started', 'Check shared flag inside while'],
          ['Deadlock', 'Threads wait forever for each other', 'Use notifyAll() & careful lock order'],
          ['Starvation', 'One thread waits too long', 'Use notifyAll() / fair locks']
        ]
      },
      syntax: `synchronized (obj) {
    while (!condition) { obj.wait(); }
    // perform work
    obj.notifyAll();
}`,
      memory: 'Golden template: synchronized(obj) + while(!cond) obj.wait() + obj.notifyAll()!'
    },
    {
      num: 9,
      time: '3 min',
      question: 'Analyze the importance of coding standards, meaningful identifiers, modularity and documentation in Java application development. Redesign a poorly structured Java program using appropriate coding practices.',
      easy: [
        '4 pillars of clean code: (1) Coding standards (consistent indentation/naming), (2) Meaningful identifiers (studentName, not x), (3) Modularity (separate small methods/classes), (4) Documentation (comments / Javadoc /** ... */).'
      ],
      diagram: {
        type: 'boxes',
        cols: 4,
        items: [
          { label: 'Standards', sub: 'Consistent style', color: '#2563eb' },
          { label: 'Names', sub: 'studentName', color: '#7c3aed' },
          { label: 'Modularity', sub: 'Small methods', color: '#0891b2' },
          { label: 'Docs', sub: '/** Javadoc */', color: '#16a34a' }
        ],
        caption: 'Clean code is readable, reusable, testable, and easy to maintain.'
      },
      syntax: `/** Javadoc comment explaining class */
class Student {
    private String studentName; // camelCase + encapsulation
}`,
      filename: 'Student.java (Improved)',
      code: `/**
 * Manages basic student information.
 */
class Student {
    private String studentName;
    private int studentMarks;

    // Initializes student details
    Student(String name, int marks) {
        studentName = name;
        studentMarks = marks;
    }

    // Displays student details
    void displayDetails() {
        System.out.println("Name: " + studentName);
        System.out.println("Marks: " + studentMarks);
    }
}

public class Main {
    public static void main(String[] args) {
        Student student = new Student("Rahul", 85);
        student.displayDetails();
    }
}`,
      extraCodeTitle: 'Poorly Structured Code (Before Refactoring)',
      extraFilename: 'Messy.java',
      extraCode: `class s{String a;int b;void p(){System.out.println(a+" "+b);}}`,
      output: `Name: Rahul
Marks: 85`,
      explain: [
        'Replaced cryptic s, a, b, p with Student, studentName, studentMarks, displayDetails.',
        'Added private encapsulation, clean formatting, constructor, and Javadoc comments.'
      ],
      memory: '4 clean-code rules: Standards + Meaningful names + Modularity + Javadoc comments. Show Before & After!'
    },
    {
      num: 10,
      time: '4 min',
      question: 'Design a JUnit test class for a calculator application containing addition, subtraction, multiplication and division methods. Include test cases for normal and exceptional inputs.',
      easy: [
        'JUnit 5 is Java\'s unit testing framework — it checks whether each method produces the expected result automatically!',
        'Put @Test above every test method.',
        'assertEquals(expected, actual) tests normal outputs. assertThrows(Exception.class, () -> ...) tests error cases like divide by zero!'
      ],
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Calculator', sub: 'add, sub, mul, div', color: '#2563eb' },
          { label: '@Test Methods', sub: 'assertEquals() for normal', color: '#16a34a' },
          { label: 'assertThrows()', sub: 'div(10,0) → ArithmeticException', color: '#dc2626' }
        ],
        caption: 'Always test BOTH normal inputs AND exceptional inputs (like b == 0)!'
      },
      table: {
        title: 'Key JUnit 5 Annotations & Assertions',
        headers: ['Term', 'Purpose'],
        rows: [
          ['@Test', 'Marks a method as a JUnit test case'],
          ['assertEquals(exp, act)', 'Passes if expected equals actual'],
          ['assertThrows(Ex.class, () -> ...)', 'Passes if expected exception is thrown']
        ]
      },
      syntax: `import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

@Test void testAdd() { assertEquals(10, c.add(5, 5)); }`,
      filename: 'Calculator.java + CalculatorTest.java',
      code: `// Calculator.java
public class Calculator {
    public int add(int a, int b) { return a + b; }
    public int subtract(int a, int b) { return a - b; }
    public int multiply(int a, int b) { return a * b; }
    public int divide(int a, int b) {
        if (b == 0) throw new ArithmeticException("Cannot divide by zero");
        return a / b;
    }
}

// CalculatorTest.java (JUnit 5)
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class CalculatorTest {
    Calculator c = new Calculator();

    @Test void testAddition()       { assertEquals(10, c.add(5, 5)); }
    @Test void testSubtraction()    { assertEquals(5, c.subtract(10, 5)); }
    @Test void testMultiplication() { assertEquals(20, c.multiply(4, 5)); }
    @Test void testDivision()       { assertEquals(5, c.divide(10, 2)); }

    @Test
    void testDivisionByZero() {
        assertThrows(ArithmeticException.class, () -> c.divide(10, 0));
    }
}`,
      output: `All 5 test cases PASS:
- Addition (5+5 == 10)
- Subtraction (10-5 == 5)
- Multiplication (4*5 == 20)
- Division (10/2 == 5)
- Division by zero throws ArithmeticException`,
      explain: [
        'Each @Test method verifies one specific behavior.',
        'divide() explicitly throws ArithmeticException when b == 0, which assertThrows confirms.'
      ],
      memory: '@Test + assertEquals(expected, actual) + assertThrows(ArithmeticException.class, () -> ...).'
    },
    {
      num: 11,
      time: '3 min',
      question: 'Evaluate the importance of unit testing in software development. Analyze how JUnit helps identify defects and improves the reliability and maintainability of Java applications.',
      easy: [
        'Unit testing checks the smallest piece of code (one method/class) in isolation.',
        '5 benefits: early bug detection, higher reliability, easier debugging, safe maintenance/refactoring, saves time.',
        'JUnit automates running tests with @Test and assertions (assertEquals, assertTrue, assertFalse, assertThrows) and reports pass/fail!'
      ],
      diagram: {
        type: 'boxes',
        cols: 3,
        items: [
          { label: 'Early Bug Catch', sub: 'Finds defects while coding', color: '#dc2626' },
          { label: 'Reliability', sub: 'Proves methods work right', color: '#16a34a' },
          { label: 'Maintainability', sub: 'Safe future code edits', color: '#2563eb' }
        ],
        caption: 'Automated unit tests act like a safety net whenever you update code!'
      },
      table: {
        title: 'How JUnit Improves Quality',
        headers: ['Feature', 'How It Helps'],
        rows: [
          ['@Test', 'Quickly defines automated test methods'],
          ['assertEquals()', 'Checks expected vs actual outputs'],
          ['assertTrue() / assertFalse()', 'Verifies boolean conditions'],
          ['assertThrows()', 'Confirms error handling works'],
          ['Test Report', 'Clearly shows passed vs failed tests']
        ]
      },
      syntax: `@Test
void testAddition() {
    assertEquals(10, 5 + 5); // Expected 10, Actual 10 → PASS
}`,
      memory: 'Unit test = small isolated test. 5 wins: early bugs, reliable, easy debug, maintainable, saves time.'
    },
    {
      num: 12,
      time: '5 min',
      question: 'Design a Java application using JDBC to establish a database connection and perform insert and retrieve operations on SOME table.',
      easy: [
        'JDBC (Java Database Connectivity) is Java\'s API to connect to SQL databases (Oracle, MySQL, etc.).',
        '5 classic JDBC steps: (1) Driver loaded (auto in JDBC 4+), (2) Connect via DriverManager.getConnection(), (3) Create Statement/PreparedStatement, (4) Run executeUpdate() or executeQuery(), (5) Read ResultSet with next() & close().'
      ],
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Java App', sub: 'import java.sql.*;', color: '#64748b' },
          { label: 'JDBC API', sub: 'Connection / Statement', color: '#2563eb' },
          { label: 'JDBC Driver', sub: 'Oracle thin driver', color: '#d97706' },
          { label: 'Database', sub: 'Oracle XEPDB1', color: '#16a34a' }
        ],
        caption: 'Memorize the 5 JDBC steps + executeUpdate() vs executeQuery()!'
      },
      table: {
        title: 'Core JDBC Components',
        headers: ['Component / Method', 'Purpose'],
        rows: [
          ['DriverManager', 'Creates DB connection via getConnection()'],
          ['Connection', 'Represents active link to the database'],
          ['PreparedStatement', 'Runs parameterized SQL using ?'],
          ['executeUpdate()', 'INSERT, UPDATE, DELETE'],
          ['executeQuery()', 'SELECT (returns ResultSet)'],
          ['ResultSet + next()', 'Stores rows and moves row by row']
        ]
      },
      syntax: `Connection con = DriverManager.getConnection(url, user, pass);
PreparedStatement ps = con.prepareStatement("INSERT INTO student VALUES (?, ?)");
ps.setInt(1, 101); ps.setString(2, "Rahul"); ps.executeUpdate();`,
      filename: 'StudentDatabase.java',
      code: `import java.sql.*;

public class StudentDatabase {
    public static void main(String[] args) {
        String url = "jdbc:oracle:thin:@localhost:1521/XEPDB1";
        String user = "system";
        String password = "your_password";

        try {
            Connection con = DriverManager.getConnection(url, user, password);
            System.out.println("Database Connected");

            // Insert record
            PreparedStatement ps = con.prepareStatement("INSERT INTO student VALUES (?, ?)");
            ps.setInt(1, 101);
            ps.setString(2, "Rahul");
            ps.executeUpdate();
            System.out.println("Record Inserted");

            // Retrieve records
            Statement st = con.createStatement();
            ResultSet rs = st.executeQuery("SELECT * FROM student");
            while (rs.next()) {
                System.out.println(rs.getInt("id") + " " + rs.getString("name"));
            }

            con.close();
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
      output: `Database Connected
Record Inserted
101 Rahul`,
      explain: [
        'Parameter indexes in JDBC start at 1 (ps.setInt(1, ...), ps.setString(2, ...)).',
        'executeUpdate() is for modifying data; executeQuery() is for SELECT.'
      ],
      memory: '5 JDBC steps: Driver → Connection → PreparedStatement/Statement → executeUpdate/Query → ResultSet & close().'
    },
    {
      num: 13,
      time: '4 min',
      question: 'Develop a JDBC program to perform CRUD operations on a Student table using appropriate JDBC interfaces. Explain the role of Connection, Statement and ResultSet.',
      easy: [
        'CRUD = Create (INSERT), Read (SELECT), Update (UPDATE), Delete (DELETE).',
        'Connection = opens the bridge to the DB. Statement = sends SQL commands. ResultSet = holds table rows returned by SELECT.'
      ],
      diagram: {
        type: 'boxes',
        cols: 4,
        items: [
          { label: 'Create', sub: 'INSERT (executeUpdate)', color: '#16a34a' },
          { label: 'Read', sub: 'SELECT (executeQuery)', color: '#2563eb' },
          { label: 'Update', sub: 'UPDATE (executeUpdate)', color: '#d97706' },
          { label: 'Delete', sub: 'DELETE (executeUpdate)', color: '#dc2626' }
        ],
        caption: 'Only SELECT uses executeQuery(); the other 3 ALL use executeUpdate()!'
      },
      table: {
        title: 'Role of Core JDBC Interfaces',
        headers: ['Interface', 'Role'],
        rows: [
          ['Connection', 'Establishes and manages database connection'],
          ['Statement', 'Executes SQL queries'],
          ['ResultSet', 'Stores rows returned by SELECT (navigate with next())']
        ]
      },
      syntax: `st.executeUpdate("INSERT ...");
ResultSet rs = st.executeQuery("SELECT ...");
st.executeUpdate("UPDATE ...");
st.executeUpdate("DELETE ...");`,
      filename: 'StudentCRUD.java',
      code: `import java.sql.*;

public class StudentCRUD {
    public static void main(String[] args) {
        String url = "jdbc:oracle:thin:@localhost:1521/XEPDB1";
        String user = "system";
        String password = "your_password";

        try {
            Connection con = DriverManager.getConnection(url, user, password);
            Statement st = con.createStatement();

            // CREATE
            st.executeUpdate("INSERT INTO Student VALUES (101, 'Rahul', 85)");
            System.out.println("Record Inserted");

            // READ
            ResultSet rs = st.executeQuery("SELECT * FROM Student");
            while (rs.next()) {
                System.out.println(rs.getInt("id") + " " + rs.getString("name") + " " + rs.getInt("marks"));
            }

            // UPDATE
            st.executeUpdate("UPDATE Student SET marks = 90 WHERE id = 101");
            System.out.println("Record Updated");

            // DELETE
            st.executeUpdate("DELETE FROM Student WHERE id = 101");
            System.out.println("Record Deleted");

            con.close();
        } catch (SQLException e) {
            System.out.println(e.getMessage());
        }
    }
}`,
      output: `Record Inserted
101 Rahul 85
Record Updated
Record Deleted`,
      explain: [
        'One Statement object executes all 4 CRUD commands cleanly.',
        'rs.next() returns false once there are no more rows.'
      ],
      memory: 'C/U/D = executeUpdate(). R = executeQuery() → ResultSet.'
    },
    {
      num: 14,
      time: '4 min',
      question: 'Analyze the risks of using Statement for dynamically constructed SQL queries. Redesign the implementation using PreparedStatement and justify its advantages.',
      easy: [
        'Joining user text directly into a SQL string ("WHERE name = \'" + name + "\'") lets hackers inject SQL code — called SQL Injection!',
        'Classic attack: if user enters  \' OR \'1\'=\'1  the query becomes WHERE name = \'\' OR \'1\'=\'1  → returns EVERY row in the table!',
        'PreparedStatement uses ? placeholders + setString(1, name). Input is treated strictly as DATA, never as SQL code.'
      ],
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'Unsafe Statement', sub: "Input: ' OR '1'='1 → Leaks ALL rows!", color: '#dc2626' },
          { label: 'Safe PreparedStatement', sub: 'WHERE name = ?  → Treats input as data only', color: '#16a34a' }
        ],
        caption: '4 wins of PreparedStatement: Security • Readability • Performance (precompiled) • Easy typed setters.'
      },
      table: {
        title: 'Statement vs PreparedStatement',
        headers: ['Feature', 'Statement', 'PreparedStatement'],
        rows: [
          ['Query style', 'String concatenation', '? placeholders'],
          ['SQL Injection?', 'HIGHLY vulnerable', 'Prevents SQL Injection'],
          ['Performance', 'Re-parsed every run', 'Precompiled & reusable'],
          ['Readability', 'Messy quotes', 'Clean & typed setters']
        ]
      },
      syntax: `// Safe parameterized query
PreparedStatement ps = con.prepareStatement("SELECT * FROM Student WHERE name = ?");
ps.setString(1, name);
ResultSet rs = ps.executeQuery();`,
      filename: 'SQLiComparison.java',
      code: `// UNSAFE using Statement (SQL Injection risk!)
String unsafe = "SELECT * FROM Student WHERE name = '" + name + "'";
Statement st = con.createStatement();
ResultSet rs1 = st.executeQuery(unsafe);

// SAFE using PreparedStatement
String safe = "SELECT * FROM Student WHERE name = ?";
PreparedStatement ps = con.prepareStatement(safe);
ps.setString(1, name);
ResultSet rs2 = ps.executeQuery();`,
      explain: [
        'If name is \' OR \'1\'=\'1, Statement runs a broken condition that is always TRUE.',
        'PreparedStatement binds ? safely so the database treats it purely as a literal string.'
      ],
      memory: "Statement + string concat = SQL Injection (' OR '1'='1). Always use PreparedStatement with ?!"
    },
    {
      num: 15,
      time: '3 min',
      question: 'Evaluate the role of Java in cloud computing, microservices, big data and enterprise applications. Recommend suitable application scenarios for each technology area.',
      easy: [
        'Pure 5-mark theory question — memorize the 4-row table + 4 Java strengths (Platform-independent, Scalable, Secure, Reliable)!'
      ],
      diagram: {
        type: 'boxes',
        cols: 4,
        items: [
          { label: 'Cloud', sub: 'AWS, Azure, GCP', color: '#2563eb' },
          { label: 'Microservices', sub: 'Spring Boot APIs', color: '#16a34a' },
          { label: 'Big Data', sub: 'Apache Hadoop', color: '#d97706' },
          { label: 'Enterprise', sub: 'Banking & ERP', color: '#7c3aed' }
        ],
        caption: 'Why Java wins in all 4: WORA portability, scalability, security, reliability!'
      },
      table: {
        title: 'Role of Java in Modern Tech Areas',
        headers: ['Area', 'Role of Java', 'Suitable Scenario'],
        rows: [
          ['Cloud Computing', 'Runs scalable apps on AWS, Azure, Google Cloud', 'Cloud-based web apps'],
          ['Microservices', 'Builds small independent services (Spring Boot)', 'E-commerce backends'],
          ['Big Data', 'Powers large-scale distributed processing (Hadoop)', 'Data analytics & batch jobs'],
          ['Enterprise Apps', 'Secure, robust, DB-connected business systems', 'Banking, ERP, management']
        ]
      },
      memory: 'Cloud(AWS) • Microservices(Spring Boot) • Big Data(Hadoop) • Enterprise(Banking/ERP).'
    },
    {
      num: 16,
      time: '5 min',
      question: 'Design a Java-based Employee Management application using JDBC for database operations and JUnit for testing employee insertion and retrieval functionalities.',
      easy: [
        'Combines Q10 (JUnit) + Q12 (JDBC) using the DAO (Data Access Object) pattern!',
        'EmployeeDAO.java holds database methods: insertEmployee(id, name, salary) and getEmployee(id).',
        'EmployeeDAOTest.java uses @Test + assertEquals("Rahul", dao.getEmployee(101)) to verify insertion & retrieval automatically.'
      ],
      diagram: {
        type: 'flow',
        steps: [
          { label: 'EmployeeDAOTest', sub: '@Test + assertEquals', color: '#7c3aed' },
          { label: 'EmployeeDAO', sub: 'insertEmployee / getEmployee', color: '#2563eb' },
          { label: 'JDBC (PreparedStmt)', sub: 'Safe SQL queries', color: '#d97706' },
          { label: 'Oracle DB', sub: 'Employee table', color: '#16a34a' }
        ],
        caption: 'DAO keeps SQL neatly separated from test/business code!'
      },
      syntax: `// DAO inserts/reads with PreparedStatement
// JUnit checks result with assertEquals("Rahul", dao.getEmployee(101));`,
      filename: 'EmployeeDAO.java + EmployeeDAOTest.java',
      code: `// 1. EmployeeDAO.java
import java.sql.*;

public class EmployeeDAO {
    String url = "jdbc:oracle:thin:@localhost:1521/XEPDB1";
    String user = "system";
    String password = "your_password";

    public void insertEmployee(int id, String name, double salary) throws SQLException {
        Connection con = DriverManager.getConnection(url, user, password);
        PreparedStatement ps = con.prepareStatement("INSERT INTO Employee VALUES (?, ?, ?)");
        ps.setInt(1, id);
        ps.setString(2, name);
        ps.setDouble(3, salary);
        ps.executeUpdate();
        con.close();
    }

    public String getEmployee(int id) throws SQLException {
        Connection con = DriverManager.getConnection(url, user, password);
        PreparedStatement ps = con.prepareStatement("SELECT name FROM Employee WHERE id = ?");
        ps.setInt(1, id);
        ResultSet rs = ps.executeQuery();
        String name = null;
        if (rs.next()) name = rs.getString("name");
        con.close();
        return name;
    }
}

// 2. EmployeeDAOTest.java
import org.junit.jupiter.api.Test;
import static org.junit.jupiter.api.Assertions.*;

class EmployeeDAOTest {
    EmployeeDAO dao = new EmployeeDAO();

    @Test
    void testInsertEmployee() throws Exception {
        dao.insertEmployee(101, "Rahul", 30000);
        assertEquals("Rahul", dao.getEmployee(101));
    }

    @Test
    void testRetrieveEmployee() throws Exception {
        assertEquals("Rahul", dao.getEmployee(101));
    }
}`,
      output: `testInsertEmployee(): PASS (inserted & fetched "Rahul")
testRetrieveEmployee(): PASS (returned "Rahul")`,
      explain: [
        'DAO (Data Access Object) isolates all JDBC queries inside one clean class.',
        'Both queries use PreparedStatement (?) to prevent SQL Injection.',
        'JUnit tests automatically confirm insert & retrieve behave correctly (in production, insert test data in @BeforeEach since JUnit does not guarantee test order).'
      ],
      memory: 'EmployeeDAO (PreparedStatement JDBC) + EmployeeDAOTest (@Test + assertEquals)!'
    }
  ]
});
