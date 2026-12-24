window.JAVA_GUIDE.overview = {
  title: 'Zero-to-Exam Java Guide — All 80 Questions (C++ → Java Edition)',
  intro: 'Every single question (Unit 1–5, Q1–Q16) has its own clean page with the exact full syllabus question on the right, compact scannable labels on the left, beginner-friendly explanations, C++ analogies, visual recall diagrams, syntax boxes, verified Java programs, and unlimited offline Listen narration.',
  bigPictureDiagram: {
    type: 'flow',
    steps: [
      { label: 'Unit 1 (Q1–Q16)', sub: 'Basics, Arrays, Strings', color: '#2563eb' },
      { label: 'Unit 2 (Q1–Q16)', sub: 'OOP & Polymorphism', color: '#7c3aed' },
      { label: 'Unit 3 (Q1–Q16)', sub: 'Packages, Exceptions, IO', color: '#0891b2' },
      { label: 'Unit 4 (Q1–Q16)', sub: 'Collections & Generics', color: '#d97706' },
      { label: 'Unit 5 (Q1–Q16)', sub: 'Threads, JUnit & JDBC', color: '#16a34a' }
    ],
    caption: 'Your entire syllabus: 5 units × 16 questions = 80 exact questions.'
  },
  cppTable: {
    title: 'C++ → Java Quick Translation Table (Read This First!)',
    headers: ['C++ (What You Know)', 'Java (What You Write)', 'Key Beginner Note'],
    rows: [
      ['#include <iostream>', 'import java.util.*;', 'Goes after package line (if any)'],
      ['int main()', 'public static void main(String[] args)', 'Must live inside a class!'],
      ['cout << "Hi " << x;', 'System.out.println("Hi " + x);', 'Use + to join text and values'],
      ['cin >> x;', 'Scanner sc = new Scanner(System.in); int x = sc.nextInt();', 'next() = 1 word, nextLine() = full line'],
      ['std::string', 'String', 'Capital S; IMMUTABLE (cannot edit in place)'],
      ['s1 == s2', 's1.equals(s2)', 'NEVER use == to compare Strings!'],
      ['ClassName obj;', 'ClassName obj = new ClassName();', 'Objects are always created with new'],
      ['this->x = x;', 'this.x = x;', 'Always dot (.), no arrow (->) for objects'],
      ['Base::show()', 'super.show() / super()', 'super() must be first line in constructor'],
      ['class Dog : public Animal', 'class Dog extends Animal', 'Only ONE parent class allowed'],
      ['Pure virtual class', 'interface + implements', 'A class can implement many interfaces'],
      ['virtual void sound()', 'void sound()', 'Methods are virtual by default in Java!'],
      ['public: / private: blocks', 'Put modifier on each member', 'Java also has default (same package)'],
      ['vector<int>', 'ArrayList<Integer>', 'Must use wrapper Integer, not int'],
      ['unordered_map<K,V>', 'HashMap<K,V>', 'put(k,v), get(k), remove(k)'],
      ['unordered_set / set', 'HashSet / TreeSet', 'Unique only / Unique + sorted'],
      ['priority_queue (max-heap)', 'PriorityQueue (MIN-heap!)', 'Smallest element comes out first!'],
      ['template <typename T>', 'class Box<T> / <T extends Comparable<T>>', 'Always extends (even for interfaces)'],
      ['namespace', 'package', 'First statement in the Java file'],
      ['destructor / delete', 'None (Garbage Collector)', 'Close files/DB with finally or try-with-resources']
    ]
  },
  traps: [
    '<strong><code>==</code> vs <code>.equals()</code>:</strong> For Strings and objects, <code>==</code> compares memory addresses. Always use <code>.equals()</code>.',
    '<strong>File name rule:</strong> A <code>public class Foo</code> must be saved as <code>Foo.java</code>.',
    '<strong>Interface methods are <code>public</code>:</strong> When a class implements an interface method, always write <code>public void method()</code>.',
    '<strong>No <code>virtual</code> keyword:</strong> Overriding works automatically at runtime in Java.',
    '<strong>Generics reject primitives:</strong> Use <code>ArrayList&lt;Integer&gt;</code>, never <code>ArrayList&lt;int&gt;</code>.',
    '<strong><code>t.start()</code> vs <code>t.run()</code>:</strong> Calling <code>start()</code> spawns a new thread; calling <code>run()</code> just executes normally on main.',
    '<strong>Checked exceptions:</strong> <code>IOException</code>, <code>SQLException</code>, <code>InterruptedException</code>, and custom <code>extends Exception</code> must be handled via <code>try-catch</code> or declared with <code>throws</code>.'
  ],
  scheduleTable: {
    title: 'Your Realistic 1-Day Battle Plan',
    headers: ['Time Block', 'Unit', 'How to Study'],
    rows: [
      ['0:00 – 0:25', 'Overview', 'Read C++ table, 7 traps & starter skeleton'],
      ['0:25 – 1:55', 'Unit 1 (Q1–Q16)', 'Basics + Strings + Arrays — easy confidence builder'],
      ['1:55 – 2:10', 'Break', 'Water & stretch'],
      ['2:10 – 3:55', 'Unit 2 (Q1–Q16)', 'OOP concepts — Q15 & Q16 reuse the same classes'],
      ['3:55 – 4:10', 'Break', 'Snack & rest eyes'],
      ['4:10 – 5:55', 'Unit 3 (Q1–Q16)', 'Packages + Exceptions + 2 File I/O patterns'],
      ['5:55 – 6:40', 'Lunch / Rest', 'Important so memory locks in!'],
      ['6:40 – 8:25', 'Unit 4 (Q1–Q16)', 'Highest ROI! Tables + Comparator + PriorityQueue'],
      ['8:25 – 8:40', 'Break', 'Walk around'],
      ['8:40 – 10:15', 'Unit 5 (Q1–Q16)', 'Threads (BankAccount) + JUnit + 1 JDBC pattern'],
      ['10:15 – 10:45', 'Final Revision', 'Draw the 3 diagrams below + check remaining questions']
    ]
  },
  starterCode: `import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        System.out.print("Enter your name: ");
        String name = sc.nextLine();

        System.out.print("Enter your roll: ");
        int roll = sc.nextInt();

        System.out.println("Hello " + name + " (" + roll + ")");
        sc.close();
    }
}`,
  jcfDiagram: {
    type: 'tree',
    root: 'Iterable → Collection   |   Map (SEPARATE!)',
    branches: [
      { label: 'List (Ordered, Dupes OK)', color: '#2563eb', children: ['ArrayList (Dynamic Array)', 'LinkedList (Nodes)', 'Vector → Stack'] },
      { label: 'Queue (FIFO / Priority)', color: '#0891b2', children: ['PriorityQueue (Min-Heap)', 'ArrayDeque (Deque)'] },
      { label: 'Set (Unique Only)', color: '#7c3aed', children: ['HashSet (No order)', 'LinkedHashSet (Insert order)', 'TreeSet (Sorted)'] },
      { label: 'Map (Key → Value)', color: '#d97706', children: ['HashMap (No order)', 'LinkedHashMap (Insert order)', 'TreeMap (Sorted keys)'] }
    ],
    caption: 'Unit 4 Q1 Master Diagram — Draw this in 10 seconds in the exam! Note: Map does NOT extend Collection.'
  },
  threadDiagram: {
    type: 'flow',
    steps: [
      { label: 'NEW', sub: 'new MyThread()', color: '#64748b' },
      { label: 'RUNNABLE', sub: 'after start()', color: '#2563eb' },
      { label: 'WAIT / SLEEP / BLOCK', sub: 'wait(), sleep(), lock', color: '#d97706' },
      { label: 'RUNNABLE', sub: 'notify() / time up', color: '#2563eb' },
      { label: 'TERMINATED', sub: 'run() finished', color: '#16a34a' }
    ],
    caption: 'Unit 5 Q3 Master Diagram — The 6 Java Thread.State values: NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.'
  }
};
