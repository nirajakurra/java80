window.JAVA_GUIDE.units.push({
  id: 'u4',
  shortTitle: 'Unit 4',
  title: 'Unit 4 – Java Collections Framework',
  color: '#d97706',
  questions: [
    {
      num: 1,
      time: '4 min',
      question: 'Analyze the Java Collections Framework hierarchy. Compare List, Set, Map and Queue based on data organization, ordering, duplicate handling and typical applications.',
      easy: [
        'Java Collections Framework (JCF) is Java\'s ready-made library of data structures (like ArrayList, HashSet, HashMap, PriorityQueue).',
        'Top root for lists/sets/queues is Iterable → Collection.',
        'IMPORTANT: Map is a SEPARATE interface — it does NOT extend Collection!'
      ],
      cpp: 'Think of JCF as Java\'s version of C++ STL containers!',
      diagram: {
        type: 'tree',
        root: 'Iterable → Collection   |   Map (SEPARATE!)',
        branches: [
          { label: 'List', color: '#2563eb', children: ['ArrayList', 'LinkedList', 'Vector → Stack'] },
          { label: 'Queue', color: '#0891b2', children: ['PriorityQueue', 'ArrayDeque'] },
          { label: 'Set', color: '#7c3aed', children: ['HashSet', 'LinkedHashSet', 'TreeSet'] },
          { label: 'Map (Separate)', color: '#d97706', children: ['HashMap', 'LinkedHashMap', 'TreeMap'] }
        ],
        caption: 'Draw this exact diagram for guaranteed full marks in SPPU!'
      },
      table: {
        title: 'List vs Set vs Queue vs Map',
        headers: ['Interface', 'Data Organization', 'Ordering', 'Duplicates', 'Application'],
        rows: [
          ['List', 'Sequence (index)', 'Insertion order', 'Allowed', 'Student names, employee list'],
          ['Set', 'Unique elements', 'Depends on class', 'NOT allowed', 'Unique roll numbers'],
          ['Queue', 'Processing line', 'Usually FIFO', 'Allowed', 'Task scheduling, printer queue'],
          ['Map', 'Key → Value pairs', 'Depends on class', 'Unique keys; dup values OK', 'Product ID → details']
        ]
      },
      syntax: `List<String> list = new ArrayList<>();
Set<Integer> set = new HashSet<>();
Queue<Integer> q = new PriorityQueue<>();
Map<Integer, String> map = new HashMap<>();`,
      memory: 'List = ordered + dupes. Set = unique. Queue = FIFO/priority. Map = Key→Value (separate from Collection!).'
    },
    {
      num: 2,
      time: '3 min',
      question: 'Evaluate ArrayList and LinkedList based on insertion, deletion, searching and memory utilization. Recommend an appropriate implementation for a frequently updated student record application.',
      easy: [
        'ArrayList stores elements in a resizable array (side-by-side in memory) → instant index access O(1), less memory, slower middle insert/delete O(n).',
        'LinkedList stores elements as connected nodes (each node has data + next/prev links) → slower index search O(n), extra memory for links, fast insert/delete once at the node O(1).',
        'Recommendation: for a normal student record app, ArrayList is better (fast index access + less memory).'
      ],
      cpp: 'Exact same as C++ std::vector (ArrayList) vs std::list (LinkedList)!',
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'ArrayList (Recommended)', sub: '[0][1][2][3] — O(1) access, low RAM', color: '#16a34a' },
          { label: 'LinkedList', sub: '[0]⇄[1]⇄[2] — O(n) access, extra pointers', color: '#d97706' }
        ],
        caption: 'Use LinkedList only if you constantly insert/delete at known positions/ends.'
      },
      table: {
        title: 'ArrayList vs LinkedList',
        headers: ['Feature', 'ArrayList', 'LinkedList'],
        rows: [
          ['Internal Structure', 'Resizable dynamic array', 'Doubly-linked nodes'],
          ['Middle Insert / Delete', 'Slower — O(n) (shifts items)', 'Faster O(1) once node reached'],
          ['Searching / Index Access', 'Fast — O(1) via get(i)', 'Slow — O(n) traversal'],
          ['Memory Usage', 'Less memory', 'More memory (prev/next links)']
        ]
      },
      syntax: `ArrayList<String> list = new ArrayList<>();
LinkedList<String> ll = new LinkedList<>();`,
      memory: 'ArrayList = vector (fast get, low RAM — default choice). LinkedList = list (fast ends/node insert).'
    },
    {
      num: 3,
      time: '4 min',
      question: 'Develop a Java program using ArrayList to store employee records and perform insertion, deletion, searching and updating operations.',
      easy: [
        '5 tiny ArrayList methods do EVERYTHING: add(), remove(), contains(), indexOf(), set().',
        'To update by name: first find index = employees.indexOf("Priya"); then if (index != -1) employees.set(index, "Sneha");.'
      ],
      cpp: 'Like std::vector<string> — just way friendlier built-in methods!',
      diagram: {
        type: 'boxes',
        cols: 4,
        items: [
          { label: 'add("Rahul")', sub: 'Insert', color: '#2563eb' },
          { label: 'remove("Amit")', sub: 'Delete', color: '#dc2626' },
          { label: 'contains("Rahul")', sub: 'Search', color: '#d97706' },
          { label: 'set(index, "Sneha")', sub: 'Update', color: '#16a34a' }
        ],
        caption: '4 CRUD operations in 4 one-line method calls!'
      },
      table: {
        title: 'ArrayList Essential Methods',
        headers: ['Method', 'Action'],
        rows: [
          ['add(x)', 'Inserts element x'],
          ['remove(x)', 'Deletes element x'],
          ['contains(x)', 'Returns true if x exists'],
          ['indexOf(x)', 'Returns position (or -1 if missing)'],
          ['set(i, newVal)', 'Replaces element at index i']
        ]
      },
      syntax: `ArrayList<String> list = new ArrayList<>();
list.add("A"); list.remove("A"); list.contains("A");
int idx = list.indexOf("B"); list.set(idx, "C");`,
      filename: 'EmployeeRecords.java',
      code: `import java.util.ArrayList;

public class EmployeeRecords {
    public static void main(String[] args) {
        ArrayList<String> employees = new ArrayList<>();

        // Insertion
        employees.add("Rahul");
        employees.add("Priya");
        employees.add("Amit");
        System.out.println("Employees: " + employees);

        // Deletion
        employees.remove("Amit");

        // Searching
        if (employees.contains("Rahul")) {
            System.out.println("Rahul found");
        }

        // Updating
        int index = employees.indexOf("Priya");
        if (index != -1) {
            employees.set(index, "Sneha");
        }

        System.out.println("Updated Employees: " + employees);
    }
}`,
      output: `Employees: [Rahul, Priya, Amit]
Rahul found
Updated Employees: [Rahul, Sneha]`,
      explain: [
        'add() appends elements in order.',
        'remove("Amit") removes the matching element.',
        'indexOf() + set() safely finds and replaces "Priya" with "Sneha".'
      ],
      memory: 'ArrayList CRUD: add → remove → contains → indexOf + set.'
    },
    {
      num: 4,
      time: '3 min',
      question: 'Analyze the differences between HashSet and TreeSet. Develop a program to store student roll numbers, eliminate duplicates and display them in sorted order.',
      easy: [
        'Both HashSet and TreeSet automatically REMOVE duplicates!',
        'HashSet uses a hash table → NO fixed order, FAST O(1) avg.',
        'TreeSet uses a Red-Black tree → ALWAYS SORTED ascending, O(log n).',
        'Because the question asks for sorted order, we pick TreeSet<Integer>!'
      ],
      cpp: 'HashSet = unordered_set<int>. TreeSet = set<int>!',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Input Rolls', sub: '105, 102, 101, 105, 103', color: '#64748b' },
          { label: 'TreeSet<Integer>', sub: 'Drops dup 105 + sorts!', color: '#d97706' },
          { label: 'Output', sub: '[101, 102, 103, 105]', color: '#16a34a' }
        ],
        caption: 'One data structure solves BOTH duplicate removal AND sorting.'
      },
      table: {
        title: 'HashSet vs TreeSet',
        headers: ['Feature', 'HashSet', 'TreeSet'],
        rows: [
          ['Ordering', 'No guaranteed order', 'Sorted ascending order'],
          ['Duplicates', 'Not allowed', 'Not allowed'],
          ['Speed', 'Faster — O(1) average', 'Slower — O(log n)'],
          ['Internal Structure', 'Hash table', 'Balanced tree (Red-Black)'],
          ['Best Use', 'Fast unique lookup', 'Unique + sorted data']
        ]
      },
      syntax: `TreeSet<Integer> rolls = new TreeSet<>();
rolls.add(105); rolls.add(102); rolls.add(105);`,
      filename: 'StudentRollNumbers.java',
      code: `import java.util.TreeSet;

public class StudentRollNumbers {
    public static void main(String[] args) {
        TreeSet<Integer> rolls = new TreeSet<>();

        rolls.add(105);
        rolls.add(102);
        rolls.add(101);
        rolls.add(105); // duplicate — auto ignored!
        rolls.add(103);

        System.out.println("Sorted Roll Numbers: " + rolls);
    }
}`,
      output: `Sorted Roll Numbers: [101, 102, 103, 105]`,
      explain: [
        'TreeSet drops the duplicate 105 automatically.',
        'Printing rolls displays elements already sorted ascending.'
      ],
      memory: 'HashSet = fast, unordered. TreeSet = sorted, O(log n). Both reject duplicates!'
    },
    {
      num: 5,
      time: '3 min',
      question: 'Evaluate HashMap, LinkedHashMap and TreeMap based on ordering, performance and key-value organization. Recommend an appropriate implementation for maintaining product details.',
      easy: [
        'All three store Key → Value pairs with UNIQUE keys (duplicate values are OK).',
        'HashMap = NO order, fastest O(1) avg (general storage).',
        'LinkedHashMap = keeps INSERTION ORDER, O(1) avg (**recommended** for product catalog in added order!).',
        'TreeMap = SORTED BY KEYS, O(log n) (best when printing sorted by Product ID).'
      ],
      cpp: 'HashMap = unordered_map, TreeMap = map, LinkedHashMap = unordered_map that remembers insertion order!',
      diagram: {
        type: 'boxes',
        cols: 3,
        items: [
          { label: 'HashMap', sub: 'No order • O(1) fastest', color: '#2563eb' },
          { label: 'LinkedHashMap', sub: 'Insertion order • O(1) (Products)', color: '#16a34a' },
          { label: 'TreeMap', sub: 'Sorted by key • O(log n)', color: '#d97706' }
        ],
        caption: 'All three forbid duplicate keys; putting an existing key UPDATES its value.'
      },
      table: {
        title: 'HashMap vs LinkedHashMap vs TreeMap',
        headers: ['Feature', 'HashMap', 'LinkedHashMap', 'TreeMap'],
        rows: [
          ['Ordering', 'No fixed order', 'Insertion order', 'Sorted by keys'],
          ['Performance', 'Fastest — O(1) avg', 'Slightly slower — O(1)', 'Slower — O(log n)'],
          ['Duplicate Keys', 'Not allowed', 'Not allowed', 'Not allowed'],
          ['Best Use', 'General lookup', 'Preserve product add order', 'Sorted product IDs']
        ]
      },
      syntax: `LinkedHashMap<Integer, String> products = new LinkedHashMap<>();
products.put(101, "Laptop");`,
      memory: 'Hash = random fast. LinkedHash = insertion order. Tree = sorted keys!'
    },
    {
      num: 6,
      time: '4 min',
      question: 'Design a Java program using HashMap to maintain student roll numbers and names. Implement searching, updating and deletion of student records.',
      easy: [
        'HashMap<Integer, String> maps Roll Number (Key) → Student Name (Value).',
        'put(k, v) inserts OR updates if key already exists!',
        'get(k) searches by roll number. remove(k) deletes by roll number.'
      ],
      cpp: 'Like unordered_map<int, string>: m[102] = "Sneha" === students.put(102, "Sneha").',
      diagram: {
        type: 'boxes',
        cols: 4,
        items: [
          { label: 'put(101, "Rahul")', sub: 'Insert', color: '#2563eb' },
          { label: 'get(102)', sub: 'Search → Priya', color: '#d97706' },
          { label: 'put(102, "Sneha")', sub: 'Update existing key!', color: '#16a34a' },
          { label: 'remove(103)', sub: 'Delete key 103', color: '#dc2626' }
        ],
        caption: 'Keys are unique — calling put() with an existing key overwrites the value!'
      },
      syntax: `HashMap<Integer, String> students = new HashMap<>();
students.put(102, "Priya");   // insert
students.get(102);            // search
students.put(102, "Sneha");   // update
students.remove(103);         // delete`,
      filename: 'StudentRecordsMap.java',
      code: `import java.util.HashMap;

public class StudentRecordsMap {
    public static void main(String[] args) {
        HashMap<Integer, String> students = new HashMap<>();

        // Insertion
        students.put(101, "Rahul");
        students.put(102, "Priya");
        students.put(103, "Amit");

        // Searching
        System.out.println("Student: " + students.get(102));

        // Updating (existing key overwrites value)
        students.put(102, "Sneha");

        // Deletion
        students.remove(103);

        System.out.println("Updated Records: " + students);
    }
}`,
      output: `Student: Priya
Updated Records: {101=Rahul, 102=Sneha}`,
      explain: [
        'students.get(102) finds "Priya" in O(1) average time.',
        'students.put(102, "Sneha") updates key 102 without adding a duplicate.',
        'students.remove(103) deletes Amit.'
      ],
      memory: 'HashMap CRUD: put (insert/update), get (search), remove (delete), containsKey (check).'
    },
    {
      num: 7,
      time: '4 min',
      question: 'Analyze how Queue and PriorityQueue differ in element processing. Develop a program that processes hospital patients according to their priority levels.',
      easy: [
        'Queue normally works FIFO (First In, First Out) — like a normal ticket line.',
        'PriorityQueue removes elements by PRIORITY instead of arrival order — like a hospital emergency room!',
        'CRITICAL JAVA TRAP: PriorityQueue is a MIN-HEAP by default — the SMALLEST number (1 = High emergency) comes out FIRST!'
      ],
      cpp: 'BIG C++ TRAP: C++ std::priority_queue is a MAX-heap (largest first). Java PriorityQueue is a MIN-heap (smallest first)!',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'add(3), add(1), add(2)', sub: '1=High, 2=Med, 3=Low', color: '#64748b' },
          { label: 'PriorityQueue (Min-Heap)', sub: 'Smallest pops FIRST!', color: '#d97706' },
          { label: 'poll() Output', sub: '1 → 2 → 3', color: '#16a34a' }
        ],
        caption: 'poll() both RETURNS and REMOVES the highest-priority element.'
      },
      table: {
        title: 'Queue vs PriorityQueue',
        headers: ['Feature', 'Queue (Normal)', 'PriorityQueue'],
        rows: [
          ['Order', 'FIFO (First In, First Out)', 'Priority order (Min-heap default)'],
          ['Next Removed', 'Oldest added item', 'Smallest / highest-priority item'],
          ['Real-life Example', 'Ticket counter', 'Hospital emergency room']
        ]
      },
      syntax: `PriorityQueue<Integer> pq = new PriorityQueue<>();
pq.add(3); pq.add(1); pq.add(2);
while (!pq.isEmpty()) { System.out.println(pq.poll()); }`,
      filename: 'Hospital.java',
      code: `import java.util.PriorityQueue;

public class Hospital {
    public static void main(String[] args) {
        PriorityQueue<Integer> patients = new PriorityQueue<>();

        // 1 = High, 2 = Medium, 3 = Low
        patients.add(3);
        patients.add(1);
        patients.add(2);

        System.out.println("Patient Processing Order:");
        while (!patients.isEmpty()) {
            System.out.println("Priority: " + patients.poll());
        }
    }
}`,
      output: `Patient Processing Order:
Priority: 1
Priority: 2
Priority: 3`,
      explain: [
        'Even though 3 was added first, PriorityQueue pops 1 (highest emergency) first!',
        'poll() removes each patient until isEmpty() becomes true.'
      ],
      memory: 'Queue = FIFO. Java PriorityQueue = MIN-heap (smallest first, OPPOSITE of C++!).'
    },
    {
      num: 8,
      time: '3 min',
      question: 'Develop a Java application using PriorityQueue to schedule tasks based on priority and display tasks in their processing order.',
      easy: [
        'Store tasks with priority prefix like "3-Email", "1-Meeting", "2-Assignment".',
        'PriorityQueue<String> orders strings alphabetically, so "1-Meeting" comes out before "2-Assignment" and "3-Email".',
        'Loop with while (!tasks.isEmpty()) System.out.println(tasks.poll());',
        'For single-digit priorities this text approach works well; for multi-digit numeric priorities (like 10 vs 2), use a Comparator (see Unit 4 Q16).'
      ],
      diagram: {
        type: 'flow',
        steps: [
          { label: '"3-Email", "1-Meeting", "2-Assignment"', sub: 'Added in any order', color: '#64748b' },
          { label: 'PriorityQueue<String>', sub: 'Min alphabetical order', color: '#d97706' },
          { label: 'poll() Loop', sub: '1-Meeting → 2-Assignment → 3-Email', color: '#16a34a' }
        ],
        caption: 'Shortest PriorityQueue program to write cleanly in the exam!'
      },
      syntax: `PriorityQueue<String> tasks = new PriorityQueue<>();
tasks.add("1-Meeting");
while (!tasks.isEmpty()) System.out.println(tasks.poll());`,
      filename: 'TaskScheduler.java',
      code: `import java.util.PriorityQueue;

public class TaskScheduler {
    public static void main(String[] args) {
        PriorityQueue<String> tasks = new PriorityQueue<>();

        tasks.add("3-Email");
        tasks.add("1-Meeting");
        tasks.add("2-Assignment");

        System.out.println("Task Processing Order:");
        while (!tasks.isEmpty()) {
            System.out.println(tasks.poll());
        }
    }
}`,
      output: `Task Processing Order:
1-Meeting
2-Assignment
3-Email`,
      explain: [
        'String implements Comparable, so PriorityQueue automatically puts "1-" before "2-" before "3-".',
        'poll() returns and removes the next highest-priority task.'
      ],
      memory: 'PriorityQueue<String> + "1-Task" + while (!isEmpty()) poll(). Mention Comparator for 10+!'
    },
    {
      num: 9,
      time: '4 min',
      question: 'Evaluate the importance of generics in improving type safety and reducing type casting. Compare generic and non-generic collection implementations with examples.',
      easy: [
        'Generics (<String>, <Integer>) let a class or collection specify EXACTLY what data type it holds.',
        'Benefit 1 (Type safety): wrong type gets caught at COMPILE TIME instead of crashing at runtime!',
        'Benefit 2 (No casting): you don\'t have to write ugly (String) list.get(0) conversions anymore.'
      ],
      cpp: 'Java Generics = C++ Templates! Key difference: Java generics only work with wrapper classes (Integer, Double, String), NEVER primitives (int).',
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'Non-Generic: ArrayList', sub: 'Accepts anything • Needs (String) cast • Runtime crash!', color: '#dc2626' },
          { label: 'Generic: ArrayList<String>', sub: 'String ONLY • Zero casting • Compile-time safe!', color: '#16a34a' }
        ],
        caption: 'Generics move bugs from scary runtime crashes to instant compile-time checks!'
      },
      table: {
        title: 'Generic vs Non-Generic Collections',
        headers: ['Feature', 'Generic (ArrayList<String>)', 'Non-Generic (ArrayList)'],
        rows: [
          ['Data type specified?', 'Yes (<String>)', 'No (stores Object)'],
          ['Type safety', 'Strong (prevents wrong type)', 'Weak'],
          ['Type casting needed?', 'No', 'Yes: (String) list.get(0)'],
          ['Error detection', 'Compile time', 'Runtime (ClassCastException)']
        ]
      },
      syntax: `// Non-generic (old, unsafe)
ArrayList list = new ArrayList();
list.add("Rahul");
String name = (String) list.get(0); // casting required!

// Generic (modern, safe)
ArrayList<String> list2 = new ArrayList<>();
list2.add("Rahul");
String name2 = list2.get(0);         // NO casting!`,
      memory: 'Generics <T> = Compile-time type safety + ZERO manual type casting!'
    },
    {
      num: 10,
      time: '4 min',
      question: 'Design a generic class named StorageBox that can store different types of objects. Demonstrate its usage with Integer, String and Double data types.',
      easy: [
        'Write <T> after the class name: class StorageBox<T>. Here T is a placeholder for ANY object type!',
        'Use the same class 3 times: StorageBox<Integer>, StorageBox<String>, StorageBox<Double> — zero duplicate code!'
      ],
      cpp: 'Exact Java equivalent of template <typename T> class StorageBox { T value; ... };!',
      diagram: {
        type: 'tree',
        root: 'class StorageBox<T>',
        branches: [
          { label: 'StorageBox<Integer>', color: '#2563eb', children: ['stores 100'] },
          { label: 'StorageBox<String>', color: '#16a34a', children: ['stores "Java"'] },
          { label: 'StorageBox<Double>', color: '#7c3aed', children: ['stores 25.5'] }
        ],
        caption: 'ONE generic class works for unlimited object types!'
      },
      syntax: `class StorageBox<T> {
    T value;
    void setValue(T value) { this.value = value; }
    T getValue() { return value; }
}`,
      filename: 'StorageBoxDemo.java',
      code: `class StorageBox<T> {
    T value;

    void setValue(T value) {
        this.value = value;
    }

    T getValue() {
        return value;
    }
}

public class Main {
    public static void main(String[] args) {
        StorageBox<Integer> box1 = new StorageBox<>();
        box1.setValue(100);

        StorageBox<String> box2 = new StorageBox<>();
        box2.setValue("Java");

        StorageBox<Double> box3 = new StorageBox<>();
        box3.setValue(25.5);

        System.out.println(box1.getValue());
        System.out.println(box2.getValue());
        System.out.println(box3.getValue());
    }
}`,
      output: `100
Java
25.5`,
      explain: [
        'T is a type parameter replaced with Integer, String, or Double when creating objects.',
        'Wrapper classes (Integer, Double) are required because generics do not accept primitives (int, double).'
      ],
      memory: 'class StorageBox<T> + setValue(T) + getValue(). Works with <Integer>, <String>, <Double>!'
    },
    {
      num: 11,
      time: '4 min',
      question: 'Develop a generic method to identify the maximum element among three values. Demonstrate its use with Integer, Double and String objects wherever comparison is supported.',
      easy: [
        'To compare generic values with compareTo(), we must restrict T to types that know how to compare themselves: <T extends Comparable<T>>.',
        'TRAP: Even though Comparable is an INTERFACE, Java generics ALWAYS use the word extends (never implements)!',
        'compareTo() returns > 0 if first is bigger, < 0 if smaller, 0 if equal.'
      ],
      diagram: {
        type: 'boxes',
        cols: 3,
        items: [
          { label: 'b.compareTo(max) > 0', sub: 'b is BIGGER', color: '#16a34a' },
          { label: 'b.compareTo(max) < 0', sub: 'b is SMALLER', color: '#dc2626' },
          { label: 'b.compareTo(max) == 0', sub: 'EQUAL', color: '#64748b' }
        ],
        caption: 'Strings compare alphabetically ("Mango" > "Banana" > "Apple"), NOT by length!'
      },
      syntax: `public static <T extends Comparable<T>> T findMax(T a, T b, T c) {
    T max = a;
    if (b.compareTo(max) > 0) max = b;
    if (c.compareTo(max) > 0) max = c;
    return max;
}`,
      filename: 'Maximum.java',
      code: `public class Maximum {
    public static <T extends Comparable<T>> T findMax(T a, T b, T c) {
        T max = a;
        if (b.compareTo(max) > 0) max = b;
        if (c.compareTo(max) > 0) max = c;
        return max;
    }

    public static void main(String[] args) {
        System.out.println(findMax(10, 20, 15));
        System.out.println(findMax(12.5, 25.5, 18.5));
        System.out.println(findMax("Apple", "Mango", "Banana"));
    }
}`,
      output: `20
25.5
Mango`,
      explain: [
        '<T extends Comparable<T>> ensures T has the compareTo() method.',
        'Java auto-boxes 10 → Integer and 12.5 → Double when calling findMax().'
      ],
      memory: '<T extends Comparable<T>> (always extends!) + compareTo() > 0.'
    },
    {
      num: 12,
      time: '4 min',
      question: 'Analyze the advantages of the Arrays and Collections utility classes. Develop a Java program demonstrating sorting, searching, reversing and shuffling operations.',
      easy: [
        'Arrays (for plain int[] arrays) and Collections (for ArrayList/List) give FREE ready-made methods so you don\'t rewrite sorting/searching from scratch!',
        'IMPORTANT: ALWAYS call sort() BEFORE calling binarySearch() — binary search requires sorted data!'
      ],
      cpp: 'Exact Java equivalent of C++ <algorithm> (std::sort, std::binary_search, std::reverse, std::shuffle)!',
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'Arrays (for int[] etc.)', sub: 'sort() • binarySearch() • toString()', color: '#2563eb' },
          { label: 'Collections (for List)', sub: 'sort() • binarySearch() • reverse() • shuffle()', color: '#d97706' }
        ],
        caption: 'Arrays = plural utility for arrays. Collections = plural utility for Collection objects!'
      },
      table: {
        title: 'Arrays vs Collections Utility Classes',
        headers: ['Operation', 'Arrays', 'Collections'],
        rows: [
          ['Works on', 'Arrays (int[], String[])', 'Collection objects (ArrayList)'],
          ['Sort', 'Arrays.sort(arr)', 'Collections.sort(list)'],
          ['Search (must be sorted)', 'Arrays.binarySearch(arr, key)', 'Collections.binarySearch(list, key)'],
          ['Reverse', 'No direct method', 'Collections.reverse(list)'],
          ['Shuffle', 'No direct method', 'Collections.shuffle(list)']
        ]
      },
      syntax: `Arrays.sort(nums);  Arrays.binarySearch(nums, 30);
Collections.sort(list);  Collections.reverse(list);  Collections.shuffle(list);`,
      filename: 'UtilityDemo.java',
      code: `import java.util.*;

public class UtilityDemo {
    public static void main(String[] args) {
        // Arrays operations
        int[] numbers = {40, 10, 30, 20};
        Arrays.sort(numbers);
        System.out.println("Sorted Array: " + Arrays.toString(numbers));
        System.out.println("Position of 30: " + Arrays.binarySearch(numbers, 30));

        // Collections operations
        ArrayList<Integer> list = new ArrayList<>(Arrays.asList(40, 10, 30, 20));
        Collections.sort(list);
        System.out.println("Sorted List: " + list);
        System.out.println("Search 30: " + Collections.binarySearch(list, 30));

        Collections.reverse(list);
        System.out.println("Reversed List: " + list);

        Collections.shuffle(list);
        System.out.println("Shuffled List: " + list);
    }
}`,
      output: `Sorted Array: [10, 20, 30, 40]
Position of 30: 2
Sorted List: [10, 20, 30, 40]
Search 30: 2
Reversed List: [40, 30, 20, 10]
Shuffled List: [30, 10, 40, 20]  (random order each run)`,
      explain: [
        'Arrays.toString(numbers) prints [10, 20, 30, 40] nicely instead of a memory hash.',
        'binarySearch(30) returns index 2 because sorting put 30 at index 2.'
      ],
      memory: 'Sort FIRST before binarySearch()! Collections adds reverse() & shuffle().'
    },
    {
      num: 13,
      time: '5 min',
      question: 'Compare Comparable and Comparator interfaces. Develop a program to sort employee records based on salary, name and employee ID using multiple comparators.',
      easy: [
        'Comparable = ONE natural default sort written INSIDE the class using compareTo() (package java.lang).',
        'Comparator = MULTIPLE custom sorts written OUTSIDE the class or via short lambdas using compare() (package java.util).',
        'To sort Employee by salary, name, AND id, Comparator makes it 1 line per sort!'
      ],
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'Comparable (java.lang)', sub: 'compareTo() • Inside class • 1 default order', color: '#2563eb' },
          { label: 'Comparator (java.util)', sub: 'compare() • Lambda / separate • MANY orders', color: '#16a34a' }
        ],
        caption: 'One rule inside class → Comparable. Many rules → Comparator!'
      },
      table: {
        title: 'Comparable vs Comparator',
        headers: ['Feature', 'Comparable', 'Comparator'],
        rows: [
          ['Package', 'java.lang', 'java.util'],
          ['Method', 'compareTo(T o)', 'compare(T a, T b)'],
          ['Where written?', 'Inside the same class', 'Separate class or lambda'],
          ['Sorting orders', 'Single natural order', 'Multiple custom orders']
        ]
      },
      syntax: `list.sort(Comparator.comparingDouble(e -> e.salary));
list.sort(Comparator.comparing(e -> e.name));
list.sort(Comparator.comparingInt(e -> e.id));`,
      filename: 'EmployeeSorting.java',
      code: `import java.util.*;

class Employee {
    int id;
    String name;
    double salary;

    Employee(int id, String name, double salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }

    public String toString() {
        return id + " " + name + " " + salary;
    }
}

public class EmployeeSorting {
    public static void main(String[] args) {
        ArrayList<Employee> employees = new ArrayList<>();
        employees.add(new Employee(103, "Rahul", 30000));
        employees.add(new Employee(101, "Amit", 40000));
        employees.add(new Employee(102, "Priya", 30000));

        employees.sort(Comparator.comparingDouble(e -> e.salary));
        System.out.println("By Salary: " + employees);

        employees.sort(Comparator.comparing(e -> e.name));
        System.out.println("By Name: " + employees);

        employees.sort(Comparator.comparingInt(e -> e.id));
        System.out.println("By ID: " + employees);
    }
}`,
      output: `By Salary: [103 Rahul 30000.0, 102 Priya 30000.0, 101 Amit 40000.0]
By Name: [101 Amit 40000.0, 102 Priya 30000.0, 103 Rahul 30000.0]
By ID: [101 Amit 40000.0, 102 Priya 30000.0, 103 Rahul 30000.0]`,
      explain: [
        'toString() tells println() how to display each Employee cleanly.',
        'Comparator.comparingDouble / comparing / comparingInt each sort in ascending order cleanly.',
        'Stable sort preserves Rahul before Priya when salaries tie at 30000.0.'
      ],
      memory: 'Comparable = compareTo (1 default). Comparator = compare (many custom). TimSort is stable!'
    },
    {
      num: 14,
      time: '4 min',
      question: 'Design a Java application to sort a list of students based on marks in descending order. If two students have equal marks, sort them alphabetically using Comparator.',
      easy: [
        'Chain 3 methods on Comparator: (1) comparingInt for marks, (2) .reversed() for DESCENDING, (3) .thenComparing() for alphabetical name tie-breaker!',
        'SYNTAX TIP: write (Student s) explicitly in the first lambda so Java compiles cleanly with .reversed().'
      ],
      diagram: {
        type: 'flow',
        steps: [
          { label: 'comparingInt(marks)', sub: 'Primary key: marks', color: '#2563eb' },
          { label: '.reversed()', sub: 'Highest marks FIRST', color: '#d97706' },
          { label: '.thenComparing(name)', sub: 'Tie? A → Z order!', color: '#16a34a' }
        ],
        caption: 'One single chained line handles both sorting rules!'
      },
      syntax: `students.sort(
    Comparator.comparingInt((Student s) -> s.marks)
              .reversed()
              .thenComparing(s -> s.name)
);`,
      filename: 'StudentSorting.java',
      code: `import java.util.*;

class Student {
    String name;
    int marks;

    Student(String name, int marks) {
        this.name = name;
        this.marks = marks;
    }

    public String toString() {
        return name + " - " + marks;
    }
}

public class StudentSorting {
    public static void main(String[] args) {
        ArrayList<Student> students = new ArrayList<>();
        students.add(new Student("Rahul", 85));
        students.add(new Student("Amit", 90));
        students.add(new Student("Priya", 85));
        students.add(new Student("Sneha", 95));

        students.sort(
            Comparator.comparingInt((Student s) -> s.marks)
                      .reversed()
                      .thenComparing(s -> s.name)
        );

        System.out.println("Sorted Students:");
        for (Student s : students) {
            System.out.println(s);
        }
    }
}`,
      output: `Sorted Students:
Sneha - 95
Amit - 90
Priya - 85
Rahul - 85`,
      explain: [
        'Marks sort descending: 95 → 90 → 85 → 85.',
        'For the tie at 85, thenComparing puts "Priya" before "Rahul" alphabetically.'
      ],
      memory: 'comparingInt((Student s) -> s.marks).reversed().thenComparing(s -> s.name)'
    },
    {
      num: 15,
      time: '4 min',
      question: 'A university wants to maintain a list of courses and their enrolled students. Design a solution using suitable List, Set and Map implementations to avoid duplicate enrollments and retrieve course-wise student details.',
      easy: [
        'Pick the PERFECT collection for each job:',
        '(1) ArrayList<String> stores the list of course names.',
        '(2) LinkedHashSet<String> stores enrolled students per course (automatically blocks duplicate enrollments!).',
        '(3) LinkedHashMap<String, LinkedHashSet<String>> links each course → its unique student set!'
      ],
      diagram: {
        type: 'flow',
        steps: [
          { label: 'ArrayList<String>', sub: '["Java", "Python"]', color: '#2563eb' },
          { label: 'LinkedHashMap', sub: 'Course → Student Set', color: '#d97706' },
          { label: 'LinkedHashSet', sub: 'Blocks dup "Rahul"!', color: '#16a34a' }
        ],
        caption: 'Adding "Rahul" twice to Java silently keeps only ONE "Rahul".'
      },
      table: {
        title: 'Chosen Collection Implementations',
        headers: ['Interface', 'Chosen Class', 'Why'],
        rows: [
          ['List', 'ArrayList', 'Maintains ordered list of courses'],
          ['Set', 'LinkedHashSet', 'Prevents duplicate students + keeps enrollment order'],
          ['Map', 'LinkedHashMap', 'Maps each course name to its student set']
        ]
      },
      syntax: `LinkedHashMap<String, LinkedHashSet<String>> records = new LinkedHashMap<>();
records.put("Java", new LinkedHashSet<>());
records.get("Java").add("Rahul");`,
      filename: 'University.java',
      code: `import java.util.*;

public class University {
    public static void main(String[] args) {
        ArrayList<String> courses = new ArrayList<>();
        LinkedHashMap<String, LinkedHashSet<String>> records = new LinkedHashMap<>();

        courses.add("Java");
        courses.add("Python");

        records.put("Java", new LinkedHashSet<>());
        records.put("Python", new LinkedHashSet<>());

        records.get("Java").add("Rahul");
        records.get("Java").add("Priya");
        records.get("Java").add("Rahul"); // duplicate ignored!

        records.get("Python").add("Amit");
        records.get("Python").add("Sneha");

        for (String course : courses) {
            System.out.println(course + ": " + records.get(course));
        }
    }
}`,
      output: `Java: [Rahul, Priya]
Python: [Amit, Sneha]`,
      explain: [
        'records.get("Java") returns the LinkedHashSet for Java.',
        'Adding "Rahul" a second time has zero effect because Sets disallow duplicates.'
      ],
      memory: 'Courses = ArrayList. Unique students = LinkedHashSet. Course→Students = LinkedHashMap.'
    },
    {
      num: 16,
      time: '4 min',
      question: 'Evaluate the suitability of different collection implementations for a smart scheduling application. Develop a PriorityQueue-based solution that schedules tasks based on priority and handles tasks having equal priorities.',
      easy: [
        'PriorityQueue handles high-priority tasks first — BUT by itself it does NOT guarantee FIFO order for equal priorities!',
        'Fix: add an int order (sequence number 1, 2, 3...) to Task, and break ties using .thenComparingInt(t -> t.order)!',
        'Also list how other collections help: ArrayList (history), HashSet (unique task IDs), HashMap (lookup by ID).'
      ],
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Task(name, priority, order)', sub: 'Tracks insertion sequence', color: '#64748b' },
          { label: '1st sort: priority', sub: 'Smaller # = higher priority', color: '#d97706' },
          { label: '2nd sort: order', sub: 'Tie → FIFO insertion order!', color: '#16a34a' }
        ],
        caption: 'Meeting (P1, #1) beats Email (P1, #3) cleanly when priorities tie!'
      },
      table: {
        title: 'Collection Suitability for Smart Scheduling',
        headers: ['Collection', 'Role in Smart Scheduler'],
        rows: [
          ['PriorityQueue', 'Processes highest-priority tasks first'],
          ['ArrayList', 'Stores completed task history'],
          ['HashSet', 'Tracks unique task IDs'],
          ['HashMap', 'Fast lookup of task details by ID']
        ]
      },
      syntax: `PriorityQueue<Task> pq = new PriorityQueue<>(
    Comparator.comparingInt((Task t) -> t.priority)
              .thenComparingInt(t -> t.order)
);`,
      filename: 'SmartScheduler.java',
      code: `import java.util.*;

class Task {
    String name;
    int priority;
    int order;

    Task(String name, int priority, int order) {
        this.name = name;
        this.priority = priority;
        this.order = order;
    }

    public String toString() {
        return name + " - Priority: " + priority;
    }
}

public class SmartScheduler {
    public static void main(String[] args) {
        PriorityQueue<Task> tasks = new PriorityQueue<>(
            Comparator.comparingInt((Task t) -> t.priority)
                      .thenComparingInt(t -> t.order)
        );

        tasks.add(new Task("Meeting", 1, 1));
        tasks.add(new Task("Assignment", 2, 2));
        tasks.add(new Task("Email", 1, 3));
        tasks.add(new Task("Report", 3, 4));

        System.out.println("Task Processing Order:");
        while (!tasks.isEmpty()) {
            System.out.println(tasks.poll());
        }
    }
}`,
      output: `Task Processing Order:
Meeting - Priority: 1
Email - Priority: 1
Assignment - Priority: 2
Report - Priority: 3`,
      explain: [
        'Priority 1 tasks come out before Priority 2 and 3.',
        'Because Meeting has order=1 and Email has order=3, Meeting is guaranteed to run first!'
      ],
      memory: 'PriorityQueue + Comparator(priority).thenComparingInt(order) = fair tie-breaking!'
    }
  ]
});
