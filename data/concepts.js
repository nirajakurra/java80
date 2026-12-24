// Short plain-English glossary of every important Java concept used in each question.
// Displayed immediately inside the Easy Meaning box right after the question.
window.JAVA_GUIDE.concepts = {
  // ===== UNIT 1 =====
  'u1-q1': [
    ['JDK', 'Full kit to write and compile Java code (includes javac + JRE).'],
    ['JRE', 'Environment to run Java programs (includes libraries + JVM).'],
    ['JVM', 'Engine that executes .class bytecode on your OS.'],
    ['javac', 'Java compiler that converts .java into .class bytecode.'],
    ['Bytecode', 'OS-independent middle code stored in .class files.'],
    ['Platform Independence', 'Same compiled bytecode runs on Windows, Linux, and Mac.']
  ],
  'u1-q2': [
    ['WORA', 'Write Once, Run Anywhere — compile once, run on any OS.'],
    ['Bytecode', 'Neutral intermediate code understood by every JVM.'],
    ['JVM', 'Translates bytecode into OS-specific machine instructions.'],
    ['Machine Code', 'Low-level binary built for only one specific OS/CPU.'],
    ['Portability', 'Ability of code to run across different operating systems.']
  ],
  'u1-q3': [
    ['Implicit Conversion', 'Automatic widening from smaller type to larger (int → double).'],
    ['Explicit Casting', 'Manual narrowing using (type); can drop decimal data.'],
    ['Data Loss', 'Losing decimal digits or range when narrowing or dividing ints.'],
    ['Integer Division', 'Dividing two ints drops decimals (10 / 3 = 3).'],
    ['Primitive Types', 'Built-in basic types like int, double, char, boolean.']
  ],
  'u1-q4': [
    ['Scanner', 'Java class for reading keyboard input (nextInt, nextDouble).'],
    ['for loop', 'Repeats code a fixed number of times (here, 5 subjects).'],
    ['if-else if', 'Decision ladder that runs the first true grade condition.'],
    ['Validation', 'Checking input range (0–100) before accepting it.'],
    ['Logical OR (||)', 'True if either side is true (used to catch invalid marks).']
  ],
  'u1-q5': [
    ['switch Statement', 'Classic multi-branch check using case, colon, and break.'],
    ['Fall-through', 'Bug where missing break causes next case to also run.'],
    ['switch Expression', 'Modern Java switch returning a value using -> arrows.'],
    ['Arrow (->)', 'Executes one case cleanly without needing break.'],
    ['yield', 'Returns a value from a multi-line switch expression block.']
  ],
  'u1-q6': [
    ['for loop', 'Entry-controlled loop used when repeat count is known.'],
    ['while loop', 'Entry-controlled loop running while condition stays true.'],
    ['do-while loop', 'Exit-controlled loop guaranteed to run at least once.'],
    ['Modulo (%)', 'Returns remainder; n % 10 extracts the last digit.'],
    ['Math.pow()', 'Raises a number to a given power (returns double).'],
    ['Armstrong Number', 'Equals sum of its digits raised to total digit count.']
  ],
  'u1-q7': [
    ['Array', 'Fixed-size list holding same-type values (int[] a).'],
    ['for-each Loop', 'Clean loop visiting every element: for (int n : a).'],
    ['Integer.MIN_VALUE', 'Smallest possible int value (starting point for largest).'],
    ['Integer.MAX_VALUE', 'Largest possible int value (starting point for smallest).'],
    ['Edge Case', 'Special input like duplicates or fewer than 2 unique numbers.']
  ],
  'u1-q8': [
    ['2D Array', 'Matrix stored as rows and columns: int[][] a.'],
    ['Nested Loop', 'Loop inside a loop to visit every [row][col] cell.'],
    ['Matrix Addition', 'Adds corresponding cells (needs identical dimensions).'],
    ['Matrix Multiplication', 'Row × column dot product (cols of A = rows of B).'],
    ['Transpose', 'Swaps rows and columns: trans[i][j] = a[j][i].']
  ],
  'u1-q9': [
    ['String', 'Immutable text class; every edit creates a new object.'],
    ['StringBuilder', 'Mutable, fast text class (not thread-safe).'],
    ['StringBuffer', 'Mutable and thread-safe (synchronized) text class.'],
    ['Immutability', 'Value cannot be modified after object creation.'],
    ['Thread Safety', 'Safe when multiple threads access/edit the same object.']
  ],
  'u1-q10': [
    ['Palindrome', 'Reads identical forward and backward (e.g., madam).'],
    ['replace()', 'Swaps matching characters (used to delete spaces).'],
    ['toLowerCase()', 'Turns all letters lowercase to ignore case differences.'],
    ['reverse()', 'StringBuilder method that flips character order.'],
    ['equals()', 'Compares actual String text (never use == for Strings).']
  ],
  'u1-q11': [
    ['Concatenation (+)', 'Joining Strings; inside loops it copies whole text repeatedly.'],
    ['O(n²) Time', 'Work grows quadratically due to repeated String copying.'],
    ['O(n) Amortized', 'Linear work as StringBuilder reuses one internal buffer.'],
    ['append()', 'Adds text directly onto the end of a StringBuilder.'],
    ['Heap Garbage', 'Unused temporary String objects waiting for GC cleanup.']
  ],
  'u1-q12': [
    ['HashMap<K,V>', 'Stores key-value pairs for fast O(1) lookup.'],
    ['split("\\\\s+")', 'Breaks a sentence into words using whitespace.'],
    ['getOrDefault()', 'Returns existing value or fallback 0 if key is missing.'],
    ['put(k, v)', 'Inserts a new entry or updates an existing key.'],
    ['keySet()', 'Returns all unique keys (words) for looping.']
  ],
  'u1-q13': [
    ['Module (JDK 9)', 'Higher-level group of related Java packages.'],
    ['module-info.java', 'Descriptor file declaring a module’s rules and links.'],
    ['exports', 'Allows other modules to access a chosen package.'],
    ['requires', 'Declares that this module depends on another module.'],
    ['Encapsulation', 'Hiding internal packages not listed in exports.']
  ],
  'u1-q14': [
    ['Scanner', 'Reads console inputs from System.in.'],
    ['nextLine()', 'Reads a full line including spaces (for student name).'],
    ['nextInt()', 'Reads a whole integer (roll number and marks).'],
    ['Validation', 'Stops early if marks fall outside 0–100.'],
    ['Floating Division', 'Dividing by 5.0 keeps decimals in percentage.']
  ],
  'u1-q15': [
    ['Class / Object', 'Bundles roll, name, and marks into one Student unit.'],
    ['ArrayList<T>', 'Resizable list that grows as new students are added.'],
    ['while (true)', 'Keeps showing the menu until user picks Exit.'],
    ['switch Menu', 'Runs Add, Display, Search, Update, or Exit by choice.'],
    ['Boolean Flag', 'Tracks whether a searched roll number was found.']
  ],
  'u1-q16': [
    ['Parallel Arrays', 'Separate arrays linked by the same index i.'],
    ['Accumulator', 'Variable (total, pass) summing values inside a loop.'],
    ['Topper Tracking', 'Stores highest mark and matching student index.'],
    ['Type Casting', '(double) total / n avoids integer division truncation.'],
    ['Pass Percentage', '(Passed students / total students) × 100.']
  ],

  // ===== UNIT 2 =====
  'u2-q1': [
    ['Class', 'Blueprint defining fields (data) and methods (actions).'],
    ['Object', 'Concrete instance built from a class using new.'],
    ['Field', 'Variable inside a class storing object state (balance).'],
    ['Method', 'Function inside a class operating on object data.'],
    ['new Keyword', 'Allocates an object in heap memory and returns its reference.']
  ],
  'u2-q2': [
    ['Constructor', 'Special initializer matching class name with NO return type.'],
    ['Default Constructor', 'Takes zero arguments; auto-added if no constructor exists.'],
    ['Parameterized', 'Takes arguments to initialize custom object values.'],
    ['Overloading', 'Multiple constructors in one class with different parameters.']
  ],
  'u2-q3': [
    ['Method Overloading', 'Same method name, different parameter list in same class.'],
    ['Compile-Time Poly', 'Compiler picks the matching method before program runs.'],
    ['Method Signature', 'Method name plus parameter count and types (not return type).'],
    ['Argument Matching', 'Compiler matches passed values to the right parameter list.']
  ],
  'u2-q4': [
    ['Encapsulation', 'Hiding data with private and exposing controlled methods.'],
    ['private', 'Restricts field access strictly to the same class.'],
    ['Getter', 'Public method that returns a private field’s value.'],
    ['Setter', 'Public method that validates before updating a private field.'],
    ['this Keyword', 'Refers to the current object when names match.']
  ],
  'u2-q5': [
    ['public', 'Accessible everywhere across all classes and packages.'],
    ['protected', 'Accessible in same package + subclasses in other packages.'],
    ['default', 'No keyword; accessible only inside the same package.'],
    ['private', 'Accessible only within the declaring class itself.'],
    ['Package', 'Folder grouping related classes (affects default/protected).']
  ],
  'u2-q6': [
    ['static Variable', 'Single shared copy owned by the class, not objects.'],
    ['this Keyword', 'Points to the current object (use dot: this.name).'],
    ['Variable Shadowing', 'Parameter with same name hides field until this. is used.'],
    ['Class-Level Access', 'Access static members via ClassName.variable.']
  ],
  'u2-q7': [
    ['Inheritance', 'Child class reuses properties/methods of parent class.'],
    ['extends', 'Java keyword linking child class to one parent class.'],
    ['Single Inheritance', 'One child inheriting directly from one parent.'],
    ['Multilevel', 'Chain inheritance: Person → Employee → Manager.'],
    ['Parent / Child', 'Superclass provides members; subclass inherits/adds more.']
  ],
  'u2-q8': [
    ['super Keyword', 'Refers directly to the immediate parent class.'],
    ['super.variable', 'Accesses parent variable hidden by child variable.'],
    ['super.method()', 'Calls the parent class version of a method.'],
    ['super()', 'Invokes parent constructor (must be first line!).']
  ],
  'u2-q9': [
    ['Constructor Chaining', 'Calling parent/other constructor before running child body.'],
    ['Implicit super()', 'Auto-inserted by Java if parent has a no-arg constructor.'],
    ['Execution Order', 'Always initializes top-down: grandparent → parent → child.'],
    ['Hierarchy', 'Multi-level parent-child chain of related classes.']
  ],
  'u2-q10': [
    ['Polymorphism', 'One interface/name performing different actions by context.'],
    ['Overloading', 'Same name, different params; resolved at compile time.'],
    ['Overriding', 'Child redefines parent method with identical signature.'],
    ['@Override', 'Annotation telling compiler to verify overriding rules.'],
    ['Virtual by Default', 'Java resolves instance method overrides at runtime automatically.']
  ],
  'u2-q11': [
    ['Dynamic Dispatch', 'JVM chooses overridden method from actual object at runtime.'],
    ['Parent Reference', 'Variable typed as Animal holding Dog or Cat objects.'],
    ['Runtime Binding', 'Method call linked while program runs, not at compile time.'],
    ['Upcasting', 'Assigning a child object to a parent reference variable.']
  ],
  'u2-q12': [
    ['abstract Class', 'Incomplete base class; cannot create its object directly.'],
    ['abstract Method', 'Method header without body that subclasses must write.'],
    ['interface', 'Contract of rules a class agrees to implement.'],
    ['implements', 'Keyword used by a class to fulfill an interface.'],
    ['public Requirement', 'Interface method implementations must be marked public.']
  ],
  'u2-q13': [
    ['abstract Class', 'Single-inheritance base allowing state and constructors.'],
    ['interface', 'Supports multiple implementation with flexible contracts.'],
    ['Multiple Inheritance', 'Java allows implementing many interfaces (not classes).'],
    ['Extensibility', 'Adding new classes (Wallet) without editing existing code.'],
    ['Polymorphic Design', 'Calling pay() through the shared Payment interface type.']
  ],
  'u2-q14': [
    ['default Method', 'Interface method with ready-made body (Java 8+).'],
    ['static Method', 'Utility method called via InterfaceName.method().'],
    ['Backward Compatibility', 'Adding new features without breaking existing classes.'],
    ['Interface Evolution', 'Upgrading old interfaces safely over time.']
  ],
  'u2-q15': [
    ['Encapsulation', 'Keeping id and name private with getter methods.'],
    ['Inheritance', 'Sharing common Employee fields across categories.'],
    ['Constructors + super()', 'Reusing parent constructor to initialize shared fields.'],
    ['Method Overriding', 'Custom calculateSalary() per employee category.']
  ],
  'u2-q16': [
    ['Parent Array', 'Employee[] holds mixed child objects together.'],
    ['Runtime Polymorphism', 'Loop calls e.calculateSalary(); JVM picks child formula.'],
    ['for-each Loop', 'Iterates cleanly across every Employee reference.'],
    ['Extensibility', 'New employee types work with zero loop changes.']
  ],

  // ===== UNIT 3 =====
  'u3-q1': [
    ['Package', 'Folder grouping related classes and interfaces together.'],
    ['package Keyword', 'First line assigning a class to its package.'],
    ['import Keyword', 'Makes classes from another package usable here.'],
    ['Name Collision', 'Avoided by separating identically named classes in packages.'],
    ['Access Control', 'Packages govern default and protected member visibility.']
  ],
  'u3-q2': [
    ['CLASSPATH', 'Path telling javac & JVM where to find .class/packages.'],
    ['-cp Flag', 'Command-line option setting CLASSPATH (dot = current folder).'],
    ['javac / java', 'Compiler and runtime launcher that both consult CLASSPATH.'],
    ['ClassNotFoundException', 'Runtime error when JVM cannot locate a required class.'],
    ['JAR File', 'Bundled library archive added to CLASSPATH when needed.']
  ],
  'u3-q3': [
    ['Nested Class', 'Class declared directly inside another class.'],
    ['Static Nested Class', 'Marked static; belongs to outer class, not an instance.'],
    ['Outer Static Access', 'Reads outer class static fields directly.'],
    ['Regular Inner Class', 'Non-static nested class tied to an outer object instance.']
  ],
  'u3-q4': [
    ['Static Nested', 'Inside class with static; no outer object required.'],
    ['Local Inner', 'Declared inside a method/block for temporary logic.'],
    ['Anonymous Inner', 'Unnamed one-time class created inline (e.g., listeners).'],
    ['Scope', 'Where a nested class is visible and can be instantiated.']
  ],
  'u3-q5': [
    ['Exception', 'Runtime disruption breaking normal program flow.'],
    ['Checked Exception', 'Compiler forces try-catch or throws (e.g., IOException).'],
    ['Unchecked Exception', 'RuntimeException subclass; not forced (e.g., divide by 0).'],
    ['Throwable', 'Root class above Exception and Error in Java.'],
    ['try-catch', 'Blocks that run risky code and safely handle errors.']
  ],
  'u3-q6': [
    ['Nested try', 'A try-catch placed inside another try block.'],
    ['Multiple catch', 'Separate catch blocks handling distinct exception types.'],
    ['finally Block', 'Always executes after try-catch (ideal for cleanup).'],
    ['Specific-First Rule', 'Catch child exceptions before generic Exception.']
  ],
  'u3-q7': [
    ['throw', 'Inside method body; creates and raises an exception object.'],
    ['throws', 'In method header; warns callers of possible exceptions.'],
    ['Exception Object', 'Instance passed to throw (new Exception("msg")).'],
    ['getMessage()', 'Returns the descriptive text attached to an exception.']
  ],
  'u3-q8': [
    ['Custom Exception', 'User-defined class extending Exception for domain errors.'],
    ['extends Exception', 'Creates a checked custom exception enforced by compiler.'],
    ['super(msg)', 'Passes error message up to parent Exception constructor.'],
    ['Domain Rule', 'Business constraint like blocking overdraft withdrawals.']
  ],
  'u3-q9': [
    ['Specific Catch', 'Catching exact errors instead of swallowing Exception.'],
    ['Minimal try Scope', 'Wrap only risky statements inside try blocks.'],
    ['Empty Catch Anti-pattern', 'Never silently ignore exceptions inside catch {}.'],
    ['try-with-resources', 'Safely auto-closes streams/connections on exit.']
  ],
  'u3-q10': [
    ['Byte Stream', 'Reads/writes raw 8-bit bytes for binary files.'],
    ['Character Stream', 'Reads/writes 16-bit chars with text encoding.'],
    ['Binary File', 'Non-text data: images, audio, video, PDFs.'],
    ['Text File', 'Human-readable characters: .txt, .csv, logs.'],
    ['Character Encoding', 'Mapping between bytes and readable characters (e.g., UTF-8).']
  ],
  'u3-q11': [
    ['FileInputStream', 'Reads raw bytes from a binary source file.'],
    ['FileOutputStream', 'Writes raw bytes to a binary destination file.'],
    ['read() == -1', 'Returns -1 when end-of-file (EOF) is reached.'],
    ['try-with-resources', 'Auto-closes both streams even if IOException fires.'],
    ['IOException', 'Checked exception covering file read/write failures.']
  ],
  'u3-q12': [
    ['FileWriter', 'Writes plain text characters into a file.'],
    ['FileReader', 'Reads characters from a text file.'],
    ['BufferedReader', 'Wraps FileReader to add fast readLine() reading.'],
    ['readLine() == null', 'Returns null at end-of-file for text streams.'],
    ['split("\\\\s+")', 'Splits a trimmed line into words by whitespace.']
  ],
  'u3-q13': [
    ['Buffering', 'Reading a large chunk into RAM to cut slow disk trips.'],
    ['BufferedInputStream', 'Fast buffered wrapper for binary byte streams.'],
    ['BufferedReader', 'Fast buffered wrapper for text with readLine().'],
    ['Unbuffered Stream', 'Hits OS/disk on every single byte or character read.']
  ],
  'u3-q14': [
    ['Text vs Binary', 'Readable chars (Notepad) vs raw bytes (media/PDF).'],
    ['Character Streams', 'FileReader/Writer and BufferedReader/Writer for text.'],
    ['Byte Streams', 'FileInput/OutputStream and Buffered wrappers for binary.'],
    ['Buffered Wrappers', 'Recommended whenever files are large or frequent.']
  ],
  'u3-q15': [
    ['CSV Line Format', 'Simple comma-separated record like 101,Rahul,85.'],
    ['FileNotFoundException', 'Child of IOException thrown when file path is missing.'],
    ['Catch Ordering', 'Must catch FileNotFoundException BEFORE IOException.'],
    ['Persistence', 'Saving data on disk so it survives program exit.']
  ],
  'u3-q16': [
    ['Multi-Package Design', 'Splits exception, booking logic, and Main cleanly.'],
    ['Custom Checked Exception', 'public class SeatNotAvailableException extends Exception.'],
    ['public Visibility', 'Required so classes/methods work across packages.'],
    ['Validation', 'Rejects both seats <= 0 and seats > availableSeats.']
  ],

  // ===== UNIT 4 =====
  'u4-q1': [
    ['JCF', 'Java Collections Framework — built-in data structures library.'],
    ['Collection Interface', 'Root parent of List, Queue, and Set (from Iterable).'],
    ['List / Set / Queue', 'Sequence (dupes) / Unique only / FIFO-or-priority line.'],
    ['Map (Separate)', 'Key-value pairs; does NOT extend Collection interface.'],
    ['Iterable', 'Top interface enabling for-each loops over collections.']
  ],
  'u4-q2': [
    ['ArrayList', 'Resizable array: O(1) index access, low RAM, O(n) mid edit.'],
    ['LinkedList', 'Doubly-linked nodes: O(n) access, extra links, fast ends.'],
    ['Index Access', 'Jumping directly to element i via list.get(i).'],
    ['Memory Overhead', 'Extra bytes per node in LinkedList for prev/next links.']
  ],
  'u4-q3': [
    ['add() / remove()', 'Inserts or deletes an element from ArrayList.'],
    ['contains()', 'Checks whether an element exists (returns boolean).'],
    ['indexOf()', 'Finds element index (or -1 if absent).'],
    ['set(i, val)', 'Updates/replaces the item sitting at index i.']
  ],
  'u4-q4': [
    ['HashSet', 'Hash table: unique only, no order, O(1) avg speed.'],
    ['TreeSet', 'Red-Black tree: unique + sorted ascending, O(log n).'],
    ['Duplicate Rejection', 'Both Sets silently ignore repeated values.'],
    ['Wrapper Integer', 'Object wrapper required because generics reject int.']
  ],
  'u4-q5': [
    ['HashMap', 'Hash table: unique keys, no order, fastest O(1) avg.'],
    ['LinkedHashMap', 'Keeps insertion order while staying O(1) avg.'],
    ['TreeMap', 'Red-Black tree keeping keys sorted in O(log n).'],
    ['Key-Value Pair', 'Unique key maps to a value (values may repeat).']
  ],
  'u4-q6': [
    ['put(k, v)', 'Adds new record OR overwrites value if key exists.'],
    ['get(k)', 'Retrieves value associated with key k in O(1) avg.'],
    ['remove(k)', 'Deletes entry for key k from the HashMap.'],
    ['containsKey(k)', 'Returns true if key k is already present.']
  ],
  'u4-q7': [
    ['Queue (FIFO)', 'First In, First Out processing like a ticket line.'],
    ['PriorityQueue', 'Min-heap by default — smallest number pops FIRST!'],
    ['poll()', 'Removes and returns the highest-priority head item.'],
    ['isEmpty()', 'Returns true once no elements remain to process.']
  ],
  'u4-q8': [
    ['PriorityQueue<String>', 'Orders strings alphabetically (lexicographical min-heap).'],
    ['Priority Prefix', '"1-Meeting" sorts before "2-Assignment" and "3-Email".'],
    ['poll() Loop', 'Processes tasks one by one until queue empties.'],
    ['Comparator Note', 'Use Comparator for multi-digit numbers (10 vs 2).']
  ],
  'u4-q9': [
    ['Generics (<T>)', 'Lets collections enforce a fixed data type at compile time.'],
    ['Type Safety', 'Prevents accidental wrong-type insertions before running.'],
    ['Type Casting', 'Manual (String) conversion eliminated by generics.'],
    ['ClassCastException', 'Runtime crash caused by bad casts in non-generic lists.']
  ],
  'u4-q10': [
    ['Generic Class', 'Class accepting a type parameter: StorageBox<T>.'],
    ['Type Parameter (T)', 'Placeholder replaced by Integer, String, or Double.'],
    ['Diamond Operator <>', 'Lets Java infer the generic type on the right side.'],
    ['Wrapper Classes', 'Integer/Double required instead of primitives int/double.']
  ],
  'u4-q11': [
    ['Generic Method', 'Method declaring its own type parameter before return type.'],
    ['Bounded Type', '<T extends Comparable<T>> restricts T to comparable types.'],
    ['extends in Generics', 'Always write extends — even when bounding to an interface.'],
    ['compareTo()', 'Returns >0 if greater, <0 if smaller, 0 if equal.'],
    ['Autoboxing', 'Java auto-converts int/double args to Integer/Double.']
  ],
  'u4-q12': [
    ['Arrays Class', 'Utility methods for plain arrays (sort, binarySearch, toString).'],
    ['Collections Class', 'Utility methods for Lists (sort, reverse, shuffle, search).'],
    ['binarySearch()', 'Fast O(log n) lookup — data MUST be sorted first!'],
    ['Arrays.toString()', 'Prints array elements cleanly instead of memory hash.']
  ],
  'u4-q13': [
    ['Comparable', 'java.lang; inside class; compareTo() for 1 default order.'],
    ['Comparator', 'java.util; external/lambda; compare() for many orders.'],
    ['Stable Sort (TimSort)', 'Keeps original order when two items tie on key.'],
    ['toString()', 'Defines readable text format when printing an object.'],
    ['comparingDouble/Int', 'Clean Java 8+ factories building Comparators.']
  ],
  'u4-q14': [
    ['comparingInt()', 'Builds Comparator sorting by an int field (marks).'],
    ['.reversed()', 'Flips ascending order into descending order.'],
    ['.thenComparing()', 'Adds tie-breaker rule (alphabetical name) on equal marks.'],
    ['Typed Lambda', '(Student s) helps Java infer types before .reversed().']
  ],
  'u4-q15': [
    ['Nested Collection', 'LinkedHashMap<String, LinkedHashSet<String>> structure.'],
    ['ArrayList', 'Maintains the ordered list of course names.'],
    ['LinkedHashSet', 'Prevents duplicate student enrollments per course.'],
    ['LinkedHashMap', 'Maps each course key to its unique enrolled student set.']
  ],
  'u4-q16': [
    ['PriorityQueue + Comparator', 'Custom ordering instead of natural/alphabetical order.'],
    ['Sequence Number (order)', 'Integer counter recording arrival order for ties.'],
    ['thenComparingInt()', 'Breaks priority ties using FIFO insertion sequence.'],
    ['Supporting Structures', 'ArrayList (history), HashSet (unique IDs), HashMap (lookup).']
  ],

  // ===== UNIT 5 =====
  'u5-q1': [
    ['Thread', 'Lightweight execution unit running concurrently in a program.'],
    ['extends Thread', 'Simple way, but consumes Java’s single inheritance slot.'],
    ['implements Runnable', 'Preferred; defines task while keeping inheritance free.'],
    ['start() vs run()', 'start() launches a new thread; run() runs on main thread!']
  ],
  'u5-q2': [
    ['Concurrency', 'Multiple threads making progress independently.'],
    ['Thread Scheduler', 'JVM/OS component picking which thread gets CPU time.'],
    ['Non-determinism', 'Output interleaving can change every time you run.'],
    ['start()', 'Transitions each thread from NEW to RUNNABLE.']
  ],
  'u5-q3': [
    ['NEW / RUNNABLE', 'Created before start() / ready or running on CPU.'],
    ['BLOCKED', 'Waiting to acquire a synchronized monitor lock.'],
    ['WAITING / TIMED_WAITING', 'Waiting indefinitely (wait/join) or timed (sleep).'],
    ['TERMINATED', 'Thread completed its run() method.'],
    ['join() / getState()', 'Waits for thread finish / reads current Thread.State.']
  ],
  'u5-q4': [
    ['Race Condition', 'Two threads modify shared data together → wrong result.'],
    ['Shared Resource', 'Single BankAccount object accessed by both threads.'],
    ['Check-Then-Act Bug', 'Both pass if(balance >= 700) before either deducts.'],
    ['Lost Update', 'Both compute 1000-700 → 300, or sequence yields -400.'],
    ['Synchronization', 'Coordinates threads so only one mutates data at a time.']
  ],
  'u5-q5': [
    ['synchronized Keyword', 'Locks the object monitor so only 1 thread enters at once.'],
    ['Monitor Lock', 'Hidden per-object lock automatically acquired/released.'],
    ['Thread Safety', 'Guarantees consistent state even with concurrent threads.'],
    ['join()', 'Ensures main waits until both threads finish printing.']
  ],
  'u5-q6': [
    ['synchronized', 'Built-in automatic lock/unlock; simple, no timeout.'],
    ['ReentrantLock', 'Explicit lock in java.util.concurrent.locks package.'],
    ['tryLock()', 'Attempts lock without waiting forever (timeout support).'],
    ['finally { unlock(); }', 'Ensures manual lock is always released on exceptions.']
  ],
  'u5-q7': [
    ['Inter-thread Comm.', 'Threads taking turns cleanly using wait() and notify().'],
    ['Producer / Consumer', 'One thread creates data; the other consumes it.'],
    ['wait()', 'Sleeps and temporarily releases the object’s monitor lock.'],
    ['notify()', 'Wakes one thread waiting on the same object monitor.'],
    ['while Flag Check', 'Re-checks available flag after waking up safely.']
  ],
  'u5-q8': [
    ['Deadlock', 'Threads stuck forever waiting for each other’s locks.'],
    ['IllegalMonitorStateEx', 'Thrown if wait()/notify() called outside synchronized.'],
    ['Missed Notification', 'notify() fires before the other thread calls wait().'],
    ['Starvation', 'A thread waits endlessly without getting CPU/lock turn.'],
    ['notifyAll()', 'Wakes all waiting threads so none stay stranded.']
  ],
  'u5-q9': [
    ['Coding Standards', 'Consistent formatting, indentation, and camelCase naming.'],
    ['Meaningful Identifiers', 'Clear names like studentName instead of cryptic a or b.'],
    ['Modularity', 'Breaking logic into focused classes and small methods.'],
    ['Javadoc (/** */)', 'Standard comments documenting classes and methods.']
  ],
  'u5-q10': [
    ['JUnit 5', 'Java framework for automated unit testing of methods.'],
    ['@Test Annotation', 'Marks a method as an executable test case.'],
    ['assertEquals(exp, act)', 'Passes only if actual output matches expected output.'],
    ['assertThrows()', 'Confirms expected exception (divide by 0) is thrown.'],
    ['Assertions', 'Static helper checks inside org.junit.jupiter.api.']
  ],
  'u5-q11': [
    ['Unit Testing', 'Testing individual methods/classes in isolation.'],
    ['Early Defect Detection', 'Catches bugs while coding before full integration.'],
    ['Maintainability', 'Tests prove future edits don’t break old behavior.'],
    ['Regression Safety', 'Re-running tests quickly catches newly introduced bugs.']
  ],
  'u5-q12': [
    ['JDBC', 'Java Database Connectivity API linking Java to SQL DBs.'],
    ['DriverManager', 'Creates DB connection via getConnection(url,user,pass).'],
    ['Connection', 'Active session bridge to the database (close when done).'],
    ['PreparedStatement', 'Runs parameterized SQL using ? placeholders safely.'],
    ['executeUpdate / Query', 'Modifies data (I/U/D) vs reads SELECT ResultSet.'],
    ['ResultSet + next()', 'Holds returned rows; next() advances one row at a time.']
  ],
  'u5-q13': [
    ['CRUD', 'Create (INSERT), Read (SELECT), Update, Delete operations.'],
    ['Connection', 'Establishes and manages the live database session.'],
    ['Statement', 'Sends SQL commands directly to the connected DB.'],
    ['ResultSet', 'Stores tabular rows returned by a SELECT query.']
  ],
  'u5-q14': [
    ['SQL Injection', 'Malicious input altering a concatenated SQL query.'],
    ['Statement Concat Risk', 'Joining user text lets \' OR \'1\'=\'1 dump all rows!'],
    ['PreparedStatement', 'Uses ? placeholders so input is treated strictly as data.'],
    ['Precompiled Reuse', 'Parses SQL once and binds typed values safely via setters.']
  ],
  'u5-q15': [
    ['Cloud Computing', 'Deploying scalable Java apps on AWS, Azure, and GCP.'],
    ['Microservices', 'Small independent services built with Spring Boot.'],
    ['Big Data', 'Large-scale processing powered by tools like Hadoop.'],
    ['Enterprise Apps', 'Secure, reliable banking, ERP, and business systems.'],
    ['JVM Portability', 'Key reason Java thrives across all 4 domains.']
  ],
  'u5-q16': [
    ['DAO Pattern', 'Data Access Object isolating all JDBC SQL in one class.'],
    ['PreparedStatement', 'Safely binds id, name, salary parameters with ?.'],
    ['JUnit 5 @Test', 'Automates verifying insert and retrieve against expected data.'],
    ['@BeforeEach Note', 'Ensures test setup runs reliably regardless of test order.']
  ]
};
