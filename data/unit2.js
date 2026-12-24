window.JAVA_GUIDE.units.push({
  id: 'u2',
  shortTitle: 'Unit 2',
  title: 'Unit 2 – Object-Oriented Programming in Java',
  color: '#7c3aed',
  questions: [
    {
      num: 1,
      time: '3 min',
      question: 'Analyze how classes, objects, fields and methods work together in an object-oriented application. Design a class representing a BankAccount with suitable data members and operations.',
      easy: [
        'Class = blueprint (template). Object = real thing built from that blueprint using new.',
        'Fields = variables storing object data (accountNumber, holderName, balance).',
        'Methods = functions acting on that data (deposit(), withdraw(), display()).'
      ],
      cpp: 'Exact same concept as C++ class — just no semicolon ; after class closing brace }, and objects are made with BankAccount b = new BankAccount();',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Class Blueprint', sub: 'Fields + Methods', color: '#7c3aed' },
          { label: 'new BankAccount()', sub: 'Creates object on Heap', color: '#2563eb' },
          { label: 'b.deposit() / withdraw()', sub: 'Updates b.balance', color: '#16a34a' }
        ],
        caption: 'One class can create many independent objects (each has its own fields).'
      },
      syntax: `class ClassName {
    dataType field;
    void methodName() { ... }
}
ClassName obj = new ClassName();`,
      filename: 'BankAccountDemo.java',
      code: `class BankAccount {
    int accountNumber;
    String holderName;
    double balance;

    void deposit(double amount) {
        balance += amount;
    }

    void withdraw(double amount) {
        if (amount <= balance)
            balance -= amount;
        else
            System.out.println("Insufficient balance");
    }

    void display() {
        System.out.println(accountNumber);
        System.out.println(holderName);
        System.out.println(balance);
    }
}

class Main {
    public static void main(String[] args) {
        BankAccount b = new BankAccount();
        b.accountNumber = 101;
        b.holderName = "Rahul";
        b.balance = 5000;

        b.deposit(1000);
        b.withdraw(2000);
        b.display();
    }
}`,
      output: `101
Rahul
4000.0`,
      explain: [
        'BankAccount defines what every account has (fields) and what it can do (methods).',
        'new BankAccount() allocates an object b in memory.',
        'deposit(1000) raises 5000 → 6000; withdraw(2000) lowers 6000 → 4000.0.'
      ],
      memory: 'Class = blueprint, Object = instance (via new), Fields = data, Methods = actions.'
    },
    {
      num: 2,
      time: '4 min',
      question: 'Evaluate the role of constructors in object initialization. Develop a Java class demonstrating default, parameterized and overloaded constructors.',
      easy: [
        'A constructor initializes an object automatically the moment you write new Student(...).',
        'Rules: same name as class, NO return type (not even void!).',
        'Default constructor = no parameters. Parameterized = takes values. Overloading = multiple constructors with DIFFERENT parameter lists.'
      ],
      cpp: 'Identical to C++ constructors! Just like C++, once you write a parameterized constructor, Java stops generating the free default constructor.',
      diagram: {
        type: 'boxes',
        cols: 3,
        items: [
          { label: 'Student()', sub: 'Default (0 args)', color: '#64748b' },
          { label: 'Student(int i)', sub: 'Parameterized (1 arg)', color: '#2563eb' },
          { label: 'Student(int i, String n)', sub: 'Overloaded (2 args)', color: '#7c3aed' }
        ],
        caption: 'Compiler picks the right constructor by counting & checking argument types.'
      },
      syntax: `class Student {
    Student() { ... }                    // default
    Student(int id) { ... }              // parameterized
    Student(int id, String name) { ... } // overloaded
}`,
      filename: 'StudentConstructors.java',
      code: `class Student {
    int id;
    String name;

    Student() {
        id = 0;
        name = "Unknown";
    }

    Student(int i) {
        id = i;
        name = "Not Assigned";
    }

    Student(int i, String n) {
        id = i;
        name = n;
    }

    void display() {
        System.out.println(id + " " + name);
    }
}

class Main {
    public static void main(String[] args) {
        Student s1 = new Student();
        Student s2 = new Student(101);
        Student s3 = new Student(102, "Rahul");

        s1.display();
        s2.display();
        s3.display();
    }
}`,
      output: `0 Unknown
101 Not Assigned
102 Rahul`,
      explain: [
        'new Student() calls the 0-arg constructor.',
        'new Student(101) calls the 1-arg constructor.',
        'new Student(102, "Rahul") calls the 2-arg constructor.'
      ],
      memory: 'Same name as class + NO return type + auto-called by new!'
    },
    {
      num: 3,
      time: '4 min',
      question: 'Design a Java program to demonstrate method overloading by implementing different versions of an area calculation method for a circle, rectangle and triangle.',
      easy: [
        'Method overloading means writing multiple methods with the SAME name in the same class, as long as their parameter list (count or types) is DIFFERENT.',
        'The compiler decides which version to call at COMPILE TIME based on the arguments you pass.',
        'Return type alone CANNOT overload a method.'
      ],
      cpp: 'Exact same as C++ function overloading!',
      diagram: {
        type: 'tree',
        root: 'Area.calculate(...)',
        branches: [
          { label: '1 arg: (r)', color: '#2563eb', children: ['Circle: 3.14 * r * r'] },
          { label: '2 args: (l, b)', color: '#7c3aed', children: ['Rectangle: l * b'] },
          { label: '3 args: (b, h, x)', color: '#16a34a', children: ['Triangle: 0.5 * b * h'] }
        ],
        caption: 'Overloading = compile-time polymorphism resolved by parameter count/types.'
      },
      syntax: `class Area {
    double calculate(double r) { ... }
    double calculate(double l, double b) { ... }
    double calculate(double b, double h, int x) { ... }
}`,
      filename: 'AreaOverload.java',
      code: `class Area {
    double calculate(double r) {
        return 3.14 * r * r;              // Circle
    }

    double calculate(double l, double b) {
        return l * b;                     // Rectangle
    }

    // int x differentiates parameter list from rectangle (double, double)
    double calculate(double b, double h, int x) {
        return 0.5 * b * h;               // Triangle
    }
}

class Main {
    public static void main(String[] args) {
        Area a = new Area();
        System.out.println("Circle: " + a.calculate(5));
        System.out.println("Rectangle: " + a.calculate(4, 6));
        System.out.println("Triangle: " + a.calculate(4, 6, 1));
    }
}`,
      output: `Circle: 78.5
Rectangle: 24.0
Triangle: 12.0`,
      explain: [
        'a.calculate(5) matches 1-parameter version (Circle).',
        'a.calculate(4, 6) matches 2-parameter version (Rectangle).',
        'a.calculate(4, 6, 1) matches 3-parameter version (Triangle).'
      ],
      memory: 'Overloading = same name, different params, chosen at compile time.'
    },
    {
      num: 4,
      time: '4 min',
      question: 'Analyze how encapsulation protects object data. Develop an Employee class using private data members and getter/setter methods with appropriate validation.',
      easy: [
        'Encapsulation = wrapping data (fields) and methods together inside a class and HIDING the data using private.',
        'Outside code cannot accidentally write e.salary = -9999! Instead it must call setSalary(-9999).',
        'Getters read private data (getSalary()). Setters validate and update private data (setSalary()).'
      ],
      cpp: 'Identical to C++ data hiding with private members + public getters/setters.',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Outside Code', sub: 'e.setSalary(-500)', color: '#64748b' },
          { label: 'Setter Validation', sub: 'if (salary > 0)', color: '#d97706' },
          { label: 'private double salary', sub: 'Protected! Invalid blocked', color: '#16a34a' }
        ],
        caption: 'private blocks direct access; setters act like a security guard!'
      },
      syntax: `private double salary;
public void setSalary(double salary) {
    if (salary > 0) this.salary = salary;
}
public double getSalary() { return salary; }`,
      filename: 'EncapsulationDemo.java',
      code: `class Employee {
    private int id;
    private String name;
    private double salary;

    public void setId(int id) {
        if (id > 0)
            this.id = id;
    }

    public void setName(String name) {
        if (name != null && !name.isEmpty())
            this.name = name;
    }

    public void setSalary(double salary) {
        if (salary > 0)
            this.salary = salary;
    }

    public int getId() { return id; }
    public String getName() { return name; }
    public double getSalary() { return salary; }
}

class Main {
    public static void main(String[] args) {
        Employee e = new Employee();
        e.setId(101);
        e.setName("Rahul");
        e.setSalary(25000);

        System.out.println(e.getId());
        System.out.println(e.getName());
        System.out.println(e.getSalary());
    }
}`,
      output: `101
Rahul
25000.0`,
      explain: [
        'private prevents direct e.salary = ... access from Main.',
        'Validation checks (id > 0, non-empty name, salary > 0) keep object data valid.',
        'this.salary refers to the object\'s field when the parameter has the same name.'
      ],
      memory: 'Encapsulation = private fields + validated public getters/setters.'
    },
    {
      num: 5,
      time: '5 min',
      question: 'Evaluate the impact of public, private, protected and default access modifiers on data accessibility. Develop a suitable Java example to demonstrate their differences.',
      easy: [
        'Access modifiers control WHERE a variable or method can be seen.',
        'Easy countdown trick: public = 4 Yes, protected = 3 Yes, default = 2 Yes, private = 1 Yes!',
        'default means NO keyword written — accessible only inside the same package.'
      ],
      cpp: 'C++ has public/protected/private blocks (public:). Java puts the modifier on EACH member and adds a 4th level: default (package-private).',
      diagram: {
        type: 'boxes',
        cols: 4,
        items: [
          { label: 'public', sub: '4 / 4 places (Anywhere)', color: '#16a34a' },
          { label: 'protected', sub: '3 / 4 (+ other pkg subclass)', color: '#2563eb' },
          { label: 'default', sub: '2 / 4 (Same pkg only)', color: '#d97706' },
          { label: 'private', sub: '1 / 4 (Same class only)', color: '#dc2626' }
        ],
        caption: 'Memorize the 4-3-2-1 rule!'
      },
      table: {
        title: 'Access Modifiers Visibility Matrix (MUST MEMORIZE)',
        headers: ['Modifier', 'Same Class', 'Same Package', 'Other Pkg (Subclass)', 'Other Pkg (Non-Subclass)'],
        rows: [
          ['public', 'Yes', 'Yes', 'Yes', 'Yes'],
          ['protected', 'Yes', 'Yes', 'Yes', 'No'],
          ['default (no keyword)', 'Yes', 'Yes', 'No', 'No'],
          ['private', 'Yes', 'No', 'No', 'No']
        ]
      },
      syntax: `public int a = 10;      // everywhere
protected int c = 30;   // same pkg + subclass in other pkg
int d = 40;             // default: same pkg only
private int b = 20;     // same class only`,
      filename: 'p1/Student.java',
      code: `package p1;

public class Student {
    public int a = 10;
    private int b = 20;
    protected int c = 30;
    int d = 40; // default

    public void display() {
        System.out.println(a); // OK
        System.out.println(b); // OK
        System.out.println(c); // OK
        System.out.println(d); // OK
    }
}`,
      extraCodeTitle: 'Cross-Package Access Demonstration (Package p2)',
      extraFilename: 'p2/TestAccess.java',
      extraCode: `package p2;
import p1.Student;

class Sub extends Student {
    void test() {
        System.out.println(a); // OK (public)
        System.out.println(c); // OK (protected in subclass)
        // System.out.println(b); // ERROR (private)
        // System.out.println(d); // ERROR (default)
    }
}

class Other {
    void test() {
        Student s = new Student();
        System.out.println(s.a); // OK (public only!)
        // s.b, s.c, s.d -> ALL ERROR here
    }
}`,
      output: `Inside same class (Student): a, b, c, d all accessible.
Other package subclass (Sub): only a, c accessible.
Other package non-subclass (Other): only a accessible.`,
      explain: [
        'private stops access everywhere outside Student.',
        'default stops access outside package p1.',
        'protected allows access in package p1 AND inside Sub (even in package p2).',
        'public allows access everywhere.'
      ],
      memory: '4-3-2-1 Rule: public(4), protected(3), default(2), private(1).'
    },
    {
      num: 6,
      time: '4 min',
      question: 'Analyze the purpose of static members and the this keyword. Develop a Java program to maintain the total number of objects created for a class using a static variable.',
      easy: [
        'static variable belongs to the CLASS itself, NOT individual objects — every object shares ONE copy (perfect for counters!).',
        'this refers to the CURRENT object — used when a parameter name matches an instance variable (this.name = name;).',
        'Access static variables cleanly using ClassName.variableName (Student.count).'
      ],
      cpp: 'Exact same as C++ static data member & this pointer — except Java writes this.name (dot), not this->name (arrow).',
      diagram: {
        type: 'boxes',
        cols: 3,
        items: [
          { label: 's1: "Rahul"', sub: 'own name', color: '#2563eb' },
          { label: 's2: "Priya"', sub: 'own name', color: '#2563eb' },
          { label: 's3: "Amit"', sub: 'own name', color: '#2563eb' }
        ],
        caption: 'All three objects SHARE one single static int count = 3 (stored at class level).'
      },
      syntax: `static int count = 0;       // shared by all objects
this.name = name;           // distinguishes field from parameter
System.out.println(Student.count);`,
      filename: 'StaticCounter.java',
      code: `class Student {
    static int count = 0; // shared across all objects
    String name;

    Student(String name) {
        this.name = name; // this.name = field, name = parameter
        count++;
    }

    void display() {
        System.out.println(name);
    }
}

class Main {
    public static void main(String[] args) {
        Student s1 = new Student("Rahul");
        Student s2 = new Student("Priya");
        Student s3 = new Student("Amit");

        s1.display();
        s2.display();
        s3.display();
        System.out.println("Total objects: " + Student.count);
    }
}`,
      output: `Rahul
Priya
Amit
Total objects: 3`,
      explain: [
        'Each constructor call increments the single shared count variable.',
        'Without static, each object would have its own count = 1.',
        'this.name = name avoids assigning parameter name to itself!'
      ],
      memory: 'static = one shared copy for the whole class. this = current object (dot, never arrow).'
    },
    {
      num: 7,
      time: '4 min',
      question: 'Develop a Java application demonstrating single and multilevel inheritance using a Person, Employee and Manager class. Identify the members inherited at each level.',
      easy: [
        'Inheritance lets a child class reuse fields and methods from a parent class using the extends keyword.',
        'Single inheritance: Employee extends Person (1 level).',
        'Multilevel inheritance: Manager extends Employee extends Person (a chain!).',
        'Private members of a parent are NOT directly accessible in a child class.'
      ],
      cpp: 'C++ writes class Employee : public Person; Java writes class Employee extends Person. Note: Java does NOT allow multiple class inheritance with extends!',
      diagram: {
        type: 'flow',
        direction: 'col',
        steps: [
          { label: 'Person (Parent)', sub: 'name, showPerson()', color: '#64748b' },
          { label: 'Employee extends Person', sub: 'inherits name, showPerson() + adds salary, showEmployee()', color: '#2563eb' },
          { label: 'Manager extends Employee', sub: 'inherits ALL above + adds department, showManager()', color: '#16a34a' }
        ],
        caption: 'Person → Employee is single inheritance. Person → Employee → Manager is multilevel inheritance.'
      },
      table: {
        title: 'Members Inherited at Each Level',
        headers: ['Class', 'Own Members', 'Inherited Members'],
        rows: [
          ['Person', 'name, showPerson()', 'None (root parent)'],
          ['Employee', 'salary, showEmployee()', 'name, showPerson()'],
          ['Manager', 'department, showManager()', 'name, showPerson(), salary, showEmployee()']
        ]
      },
      syntax: `class Child extends Parent { ... }`,
      filename: 'InheritanceDemo.java',
      code: `class Person {
    String name = "Rahul";
    void showPerson() {
        System.out.println("Name: " + name);
    }
}

class Employee extends Person {
    int salary = 30000;
    void showEmployee() {
        System.out.println("Salary: " + salary);
    }
}

class Manager extends Employee {
    String department = "IT";
    void showManager() {
        System.out.println("Department: " + department);
    }
}

class Main {
    public static void main(String[] args) {
        Manager m = new Manager();
        m.showPerson();
        m.showEmployee();
        m.showManager();
    }
}`,
      output: `Name: Rahul
Salary: 30000
Department: IT`,
      explain: [
        'One Manager object m can call methods from Person, Employee, AND Manager!',
        'extends sets up the parent-child relationship cleanly.'
      ],
      memory: 'Java uses extends (not :). Manager gets EVERYTHING from Employee and Person.'
    },
    {
      num: 8,
      time: '4 min',
      question: 'Analyze the role of the super keyword in accessing parent-class variables, methods and constructors. Develop a program demonstrating all three applications.',
      easy: [
        'super refers to the immediate PARENT class.',
        'It has 3 uses: (1) super.variable (reads hidden parent variable), (2) super.method() (calls parent method), (3) super() (calls parent constructor).',
        'CRITICAL RULE: super() MUST be the very FIRST statement inside a child constructor!'
      ],
      cpp: 'Replaces Base::member and initializer list : Base() in C++!',
      diagram: {
        type: 'boxes',
        cols: 3,
        items: [
          { label: 'super.name', sub: 'Parent variable', color: '#2563eb' },
          { label: 'super.display()', sub: 'Parent method', color: '#7c3aed' },
          { label: 'super()', sub: 'Parent constructor (1st line!)', color: '#16a34a' }
        ],
        caption: 'All 3 applications of super in one quick view.'
      },
      syntax: `Child() {
    super();           // MUST be 1st line!
}
void show() {
    System.out.println(super.name);
    super.display();
}`,
      filename: 'SuperDemo.java',
      code: `class Parent {
    String name = "Parent";

    Parent() {
        System.out.println("Parent constructor");
    }

    void display() {
        System.out.println("Parent method");
    }
}

class Child extends Parent {
    String name = "Child";

    Child() {
        super(); // calls Parent() - MUST be first line
        System.out.println("Child constructor");
    }

    void show() {
        System.out.println(super.name); // "Parent" instead of "Child"
        super.display();
    }
}

class Main {
    public static void main(String[] args) {
        Child c = new Child();
        c.show();
    }
}`,
      output: `Parent constructor
Child constructor
Parent
Parent method`,
      explain: [
        'Creating Child c triggers super() first, printing "Parent constructor" then "Child constructor".',
        'super.name reaches past Child\'s shadowing variable to read Parent\'s "Parent".',
        'super.display() runs Parent\'s method directly.'
      ],
      memory: '3 supers: super.var, super.method(), super() (always 1st line!).'
    },
    {
      num: 9,
      time: '3 min',
      question: 'Design a Java program to demonstrate constructor chaining in an inheritance hierarchy. Explain the order in which constructors are executed.',
      easy: [
        'Constructor chaining means one constructor calls another constructor before finishing its own body.',
        'In inheritance, child constructor automatically calls parent constructor via super() — even if you do NOT write super() yourself!',
        'Order is always TOP-DOWN: grandparent → parent → child.'
      ],
      cpp: 'Exact same top-down constructor order as C++! (Bonus: Java also allows this() to chain constructors in the SAME class.)',
      diagram: {
        type: 'flow',
        steps: [
          { label: '1. Person()', sub: 'Runs FIRST', color: '#64748b' },
          { label: '2. Employee()', sub: 'Runs SECOND', color: '#2563eb' },
          { label: '3. Manager()', sub: 'Runs LAST', color: '#16a34a' }
        ],
        caption: 'Java auto-inserts super() as the first line if you omit it (when parent has a no-arg constructor).'
      },
      syntax: `// Java implicitly does:
class Child extends Parent {
    Child() {
        super(); // inserted automatically!
        ...
    }
}`,
      filename: 'ConstructorChain.java',
      code: `class Person {
    Person() {
        System.out.println("Person constructor");
    }
}

class Employee extends Person {
    Employee() {
        System.out.println("Employee constructor");
    }
}

class Manager extends Employee {
    Manager() {
        System.out.println("Manager constructor");
    }
}

class Main {
    public static void main(String[] args) {
        Manager m = new Manager();
    }
}`,
      output: `Person constructor
Employee constructor
Manager constructor`,
      explain: [
        'Manager() implicitly calls super() → Employee().',
        'Employee() implicitly calls super() → Person().',
        'So Person initializes first, then Employee, then Manager last!'
      ],
      memory: 'Order is always Parent → Child (top to bottom). Java adds hidden super().'
    },
    {
      num: 10,
      time: '5 min',
      question: 'Differentiate method overloading and method overriding. Evaluate how compile-time and runtime polymorphism are achieved in Java with suitable programs.',
      easy: [
        'Polymorphism = one name behaving differently in different situations.',
        'Compile-time polymorphism = Overloading (same method name, DIFFERENT params, usually same class). Compiler decides.',
        'Runtime polymorphism = Overriding (child redefines parent method with SAME signature, requires inheritance). JVM decides at runtime from the ACTUAL object.'
      ],
      cpp: 'BIG C++ DIFFERENCE: In C++, you MUST write the keyword virtual for runtime overriding. In Java, normal instance methods are VIRTUAL BY DEFAULT!',
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'Overloading (Compile-Time)', sub: 'Same name • Diff params • Same class', color: '#2563eb' },
          { label: 'Overriding (Runtime)', sub: 'Same signature • Inheritance • @Override', color: '#16a34a' }
        ],
        caption: 'Memorize: Overloading = Compile-time. Overriding = Runtime.'
      },
      table: {
        title: 'Method Overloading vs Method Overriding',
        headers: ['Feature', 'Method Overloading', 'Method Overriding'],
        rows: [
          ['Definition', 'Same name, different parameters', 'Child redefines parent method'],
          ['Where?', 'Usually same class', 'Requires inheritance'],
          ['Parameters', 'Must be different', 'Signature must match'],
          ['Polymorphism Type', 'Compile-time (static)', 'Runtime (dynamic)']
        ]
      },
      syntax: `// Overloading: int add(int a, int b) & int add(int a, int b, int c)
// Overriding:
class Dog extends Animal {
    @Override void sound() { System.out.println("Dog barks"); }
}`,
      filename: 'PolymorphismDemo.java',
      code: `// 1. Compile-time polymorphism (Overloading)
class Calculator {
    int add(int a, int b) { return a + b; }
    int add(int a, int b, int c) { return a + b + c; }
}

// 2. Runtime polymorphism (Overriding)
class Animal {
    void sound() { System.out.println("Animal makes sound"); }
}

class Dog extends Animal {
    @Override
    void sound() { System.out.println("Dog barks"); }
}

class Main {
    public static void main(String[] args) {
        Calculator c = new Calculator();
        System.out.println(c.add(10, 20));      // 30
        System.out.println(c.add(10, 20, 30));  // 60

        Animal a = new Dog();  // parent ref, child object
        a.sound();             // Dog barks (runtime!)
    }
}`,
      output: `30
60
Dog barks`,
      explain: [
        'c.add(...) is resolved at compile time by counting arguments.',
        'Animal a = new Dog(); a.sound(); runs Dog\'s sound() at runtime because the actual object is Dog.'
      ],
      memory: 'Overload = Compile-time (diff params). Override = Runtime (same signature, virtual by default!).'
    },
    {
      num: 11,
      time: '3 min',
      question: 'Develop a Java program demonstrating dynamic method dispatch using a parent-class reference referring to different child-class objects.',
      easy: [
        'Dynamic method dispatch simply means: ONE parent reference variable (Animal a;) points to different child objects one after another (Dog, then Cat).',
        'Every time you call a.sound(), Java checks the ACTUAL object sitting inside a at runtime — NOT the reference type Animal.'
      ],
      cpp: 'Like Animal* a; a = new Dog(); a->sound(); with virtual functions in C++ — except Java does it automatically without * or virtual!',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Animal a;', sub: 'Parent reference', color: '#64748b' },
          { label: 'a = new Dog()', sub: 'a.sound() → "Dog barks"', color: '#2563eb' },
          { label: 'a = new Cat()', sub: 'a.sound() → "Cat meows"', color: '#16a34a' }
        ],
        caption: 'Reference type stays Animal; executed method follows the ACTUAL object!'
      },
      syntax: `Animal a;
a = new Dog(); a.sound();   // Dog's version
a = new Cat(); a.sound();   // Cat's version`,
      filename: 'DispatchDemo.java',
      code: `class Animal {
    void sound() { System.out.println("Animal makes sound"); }
}

class Dog extends Animal {
    void sound() { System.out.println("Dog barks"); }
}

class Cat extends Animal {
    void sound() { System.out.println("Cat meows"); }
}

class Main {
    public static void main(String[] args) {
        Animal a;
        a = new Dog();
        a.sound();

        a = new Cat();
        a.sound();
    }
}`,
      output: `Dog barks
Cat meows`,
      explain: [
        'One parent reference a is reused for both Dog and Cat.',
        'JVM picks Dog.sound() first and Cat.sound() second based on the real object at runtime.'
      ],
      memory: 'Parent ref → actual object decides which overridden method runs!'
    },
    {
      num: 12,
      time: '4 min',
      question: 'Analyze the need for abstract classes and interfaces. Design an application using an abstract class Shape and an interface Printable to calculate and display geometrical properties.',
      easy: [
        'Abstract class (abstract class Shape) is an incomplete base class — you CANNOT write new Shape();. It can mix normal and abstract methods.',
        'Interface (interface Printable) defines a contract/rule that classes agree to obey using implements.',
        'A single class can do BOTH at once: class Circle extends Shape implements Printable.',
        'Important rule: interface methods are public abstract by default, so implementing classes must declare public void print() (omitting public causes a compile error).'
      ],
      cpp: 'Abstract class ≈ C++ class with a pure virtual function (= 0). Interface ≈ pure abstract class with no data members.',
      diagram: {
        type: 'boxes',
        cols: 2,
        items: [
          { label: 'abstract class Shape', sub: 'extends Shape  (base identity)', color: '#7c3aed' },
          { label: 'interface Printable', sub: 'implements Printable  (capability rule)', color: '#0891b2' }
        ],
        caption: 'Circle extends Shape implements Printable — combines both cleanly!'
      },
      syntax: `interface Printable { void print(); }
abstract class Shape { abstract double calculateArea(); }
class Circle extends Shape implements Printable {
    double calculateArea() { ... }
    public void print() { ... }   // MUST be public!
}`,
      filename: 'ShapeDemo.java',
      code: `interface Printable {
    void print();
}

abstract class Shape {
    abstract double calculateArea();
}

class Circle extends Shape implements Printable {
    double radius = 5;

    double calculateArea() {
        return 3.14 * radius * radius;
    }

    public void print() { // public is REQUIRED!
        System.out.println("Circle Area: " + calculateArea());
    }
}

class Main {
    public static void main(String[] args) {
        Circle c = new Circle();
        c.print();
    }
}`,
      output: `Circle Area: 78.5`,
      explain: [
        'Shape forces subclasses to implement calculateArea().',
        'Printable forces implementing classes to provide public void print().',
        'Circle satisfies both — giving structure (Shape) + behavior contract (Printable).'
      ],
      memory: 'extends ONE abstract class, implements MANY interfaces. Always mark interface impl methods public!'
    },
    {
      num: 13,
      time: '4 min',
      question: 'Evaluate the differences between abstract classes and interfaces in terms of inheritance, implementation and flexibility. Recommend an appropriate approach for designing a payment processing system.',
      easy: [
        'Abstract class gives shared base code/state, but a class can extend ONLY ONE class.',
        'Interface defines pure rules/behavior, and a class can implement MULTIPLE interfaces — way more flexible!',
        'For a Payment System (UPI, Credit Card, Debit Card), recommend a Payment interface with pay() so new payment types can be added anytime without touching old code.'
      ],
      cpp: 'Java replaced C++ multiple class inheritance (diamond problem!) with multiple interface implementation.',
      diagram: {
        type: 'tree',
        root: 'interface Payment { void pay(double amt); }',
        branches: [
          { label: 'UPIPayment', color: '#2563eb', children: ['implements Payment'] },
          { label: 'CreditCardPayment', color: '#7c3aed', children: ['implements Payment'] },
          { label: 'DebitCardPayment', color: '#16a34a', children: ['implements Payment'] }
        ],
        caption: 'Easy to plug in NetBankingPayment later without changing existing code!'
      },
      table: {
        title: 'Abstract Class vs Interface',
        headers: ['Feature', 'Abstract Class', 'Interface'],
        rows: [
          ['Keyword', 'abstract class', 'interface'],
          ['Used by class via', 'extends', 'implements'],
          ['Multiple inheritance?', 'Only 1 class', 'Multiple interfaces allowed'],
          ['Constructors & fields', 'Can have both', 'No constructors; constants only (public static final)'],
          ['Methods', 'Abstract + normal methods', 'Abstract, default & static methods']
        ]
      },
      syntax: `interface Payment { void pay(double amt); }
class UPIPayment implements Payment {
    public void pay(double amt) { ... }
}`,
      filename: 'PaymentSystem.java',
      code: `interface Payment {
    void pay(double amount);
}

class UPIPayment implements Payment {
    public void pay(double amount) {
        System.out.println("Paid via UPI: " + amount);
    }
}

class CreditCardPayment implements Payment {
    public void pay(double amount) {
        System.out.println("Paid via Credit Card: " + amount);
    }
}

class Main {
    public static void main(String[] args) {
        Payment p = new UPIPayment();
        p.pay(500);
        p = new CreditCardPayment();
        p.pay(1200);
    }
}`,
      output: `Paid via UPI: 500.0
Paid via Credit Card: 1200.0`,
      explain: [
        'Every payment option follows the exact same pay() rule.',
        'Adding DebitCardPayment or WalletPayment later requires zero changes to existing classes.'
      ],
      memory: 'Payment System = Payment interface (flexible, easy to add new methods, multiple implements!).'
    },
    {
      num: 14,
      time: '4 min',
      question: 'Develop a Java program demonstrating interface evolution using default and static methods. Explain how these methods support backward compatibility.',
      easy: [
        'Before Java 8, interfaces could ONLY have empty abstract methods. Adding a new method broke EVERY existing class!',
        'default method = a method WITH ready-made body inside an interface. Old classes keep working without rewriting them (backward compatibility!).',
        'static method = helper method belonging to the interface itself, called using InterfaceName.method() (not through an object).'
      ],
      cpp: 'Think of default as a ready-made fallback implementation, and static as a namespace helper attached to the interface.',
      diagram: {
        type: 'boxes',
        cols: 3,
        items: [
          { label: 'abstract void start()', sub: 'Child MUST write this', color: '#dc2626' },
          { label: 'default void fuelType()', sub: 'Ready-made code (old code safe!)', color: '#16a34a' },
          { label: 'static void info()', sub: 'Call via Vehicle.info()', color: '#2563eb' }
        ],
        caption: 'Java 8 interface = abstract (must override) + default (backward compatible) + static (utility).'
      },
      syntax: `interface Vehicle {
    void start();                                  // abstract
    default void fuelType() { ... }                // ready-made
    static void info() { ... }                     // Vehicle.info()
}`,
      filename: 'InterfaceEvolution.java',
      code: `interface Vehicle {
    void start();

    default void fuelType() {
        System.out.println("Uses fuel or electricity");
    }

    static void info() {
        System.out.println("Vehicle Interface");
    }
}

class Bike implements Vehicle {
    public void start() {
        System.out.println("Bike started");
    }
}

class Main {
    public static void main(String[] args) {
        Bike b = new Bike();
        b.start();
        b.fuelType();     // inherited default method
        Vehicle.info();   // called using interface name
    }
}`,
      output: `Bike started
Uses fuel or electricity
Vehicle Interface`,
      explain: [
        'Bike ONLY implements start(), yet b.fuelType() works automatically!',
        'If 100 classes already implemented Vehicle, adding a default method breaks NONE of them → backward compatibility.',
        'Vehicle.info() runs utility code straight from the interface name.'
      ],
      memory: 'default = ready-made code (backward compatibility). static = InterfaceName.method().'
    },
    {
      num: 15,
      time: '5 min',
      question: 'An organization needs to maintain employee records for permanent, contract and parttime employees. Design an object-oriented Java application using inheritance, encapsulation, constructors and method overriding.',
      easy: [
        'This puts 4 OOP pillars into ONE program:',
        '(1) Encapsulation: private id & name + getId(), getName() in Employee.',
        '(2) Constructor: Employee(id, name) + children call super(id, name).',
        '(3) Inheritance: Permanent, Contract, PartTime all extend Employee.',
        '(4) Overriding: each child writes its own calculateSalary().'
      ],
      cpp: 'Study Q15 & Q16 together — they use the EXACT same 4-class hierarchy (Employee → Permanent, Contract, PartTime)!',
      diagram: {
        type: 'tree',
        root: 'Employee (private id, name + calculateSalary())',
        branches: [
          { label: 'Permanent', color: '#2563eb', children: ['salary', 'returns salary'] },
          { label: 'Contract', color: '#7c3aed', children: ['hours, rate', 'returns hours * rate'] },
          { label: 'PartTime', color: '#16a34a', children: ['hours, rate', 'returns hours * rate'] }
        ],
        caption: 'One parent manages shared identity; children manage specific salary formulas.'
      },
      syntax: `class Permanent extends Employee {
    double salary;
    Permanent(int id, String name, double salary) {
        super(id, name);
        this.salary = salary;
    }
    @Override double calculateSalary() { return salary; }
}`,
      filename: 'EmployeeRecordsOOP.java',
      code: `class Employee {
    private int id;
    private String name;

    Employee(int id, String name) {
        this.id = id;
        this.name = name;
    }

    String getName() { return name; }
    int getId() { return id; }
    double calculateSalary() { return 0; }
}

class Permanent extends Employee {
    double salary;
    Permanent(int id, String name, double salary) {
        super(id, name);
        this.salary = salary;
    }
    @Override
    double calculateSalary() { return salary; }
}

class Contract extends Employee {
    double hours, rate;
    Contract(int id, String name, double hours, double rate) {
        super(id, name);
        this.hours = hours;
        this.rate = rate;
    }
    @Override
    double calculateSalary() { return hours * rate; }
}

class PartTime extends Employee {
    double hours, rate;
    PartTime(int id, String name, double hours, double rate) {
        super(id, name);
        this.hours = hours;
        this.rate = rate;
    }
    @Override
    double calculateSalary() { return hours * rate; }
}

class Main {
    public static void main(String[] args) {
        Employee e1 = new Permanent(1, "Rahul", 30000);
        Employee e2 = new Contract(2, "Priya", 100, 200);
        Employee e3 = new PartTime(3, "Amit", 50, 100);

        System.out.println(e1.getName() + ": " + e1.calculateSalary());
        System.out.println(e2.getName() + ": " + e2.calculateSalary());
        System.out.println(e3.getName() + ": " + e3.calculateSalary());
    }
}`,
      output: `Rahul: 30000.0
Priya: 20000.0
Amit: 5000.0`,
      explain: [
        'private id & name enforce encapsulation.',
        'super(id, name) reuses the parent constructor.',
        'Employee e1 = new Permanent(...) calls Permanent\'s overridden calculateSalary() at runtime!'
      ],
      memory: '4 pillars in 1 program: private (encap) + super() (ctor) + extends (inherit) + @Override (salary).'
    },
    {
      num: 16,
      time: '4 min',
      question: 'Evaluate the design of an Employee Management System that uses inheritance and polymorphism. Propose a suitable class hierarchy and implement salary calculation differently for different employee categories.',
      easy: [
        'Same class hierarchy as Q15 — now we store ALL employee types inside ONE parent array: Employee[] employees = { ... };',
        'A single for-each loop (for (Employee e : employees)) calls e.calculateSalary(), and Java automatically runs each category\'s formula!',
        'Why it\'s a great design: avoids duplicated code, handles mixed types cleanly, and adding a new category (like Intern) is super easy.'
      ],
      cpp: 'Like vector<Employee*> with virtual double calculateSalary() in C++ — Java just writes Employee[] employees cleanly!',
      diagram: {
        type: 'flow',
        steps: [
          { label: 'Employee[] Array', sub: '[Permanent, Contract, PartTime]', color: '#7c3aed' },
          { label: 'for (Employee e : employees)', sub: 'One single loop', color: '#2563eb' },
          { label: 'e.calculateSalary()', sub: '30000.0 | 20000.0 | 5000.0', color: '#16a34a' }
        ],
        caption: 'Design win: adding a new employee category requires ZERO changes to the loop!'
      },
      syntax: `Employee[] employees = {
    new Permanent("Rahul"),
    new Contract("Priya"),
    new PartTime("Amit")
};
for (Employee e : employees) { e.calculateSalary(); }`,
      filename: 'EmployeeMgmt.java',
      code: `class Employee {
    String name;
    Employee(String name) { this.name = name; }
    double calculateSalary() { return 0; }
}

class Permanent extends Employee {
    Permanent(String name) { super(name); }
    double calculateSalary() { return 30000; }
}

class Contract extends Employee {
    Contract(String name) { super(name); }
    double calculateSalary() { return 100 * 200; }
}

class PartTime extends Employee {
    PartTime(String name) { super(name); }
    double calculateSalary() { return 50 * 100; }
}

class Main {
    public static void main(String[] args) {
        Employee[] employees = {
            new Permanent("Rahul"),
            new Contract("Priya"),
            new PartTime("Amit")
        };

        for (Employee e : employees) {
            System.out.println(e.name + ": " + e.calculateSalary());
        }
    }
}`,
      output: `Rahul: 30000.0
Priya: 20000.0
Amit: 5000.0`,
      explain: [
        'One array of type Employee[] holds objects of Permanent, Contract, and PartTime.',
        'At runtime, e.calculateSalary() dispatches to each object\'s own overridden version.',
        'Evaluation points: code reuse, loose coupling, easy extensibility.'
      ],
      memory: 'Employee[] + for-each + e.calculateSalary() = clean inheritance + runtime polymorphism!'
    }
  ]
});
