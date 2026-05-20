const pythonTests = [
    {
        moduleName: "Module 1: Python Basics",
        questions: [
            { q: "1. What is the output of print(type([]))?", options: ["<class 'list'>", "<class 'array'>", "<type 'list'>", "list"], ans: 0 },
            { q: "2. Which of the following is immutable?", options: ["List", "Dictionary", "Set", "Tuple"], ans: 3 },
            { q: "3. How do you insert comments in Python?", options: ["// comment", "/* comment */", "# comment", "<!-- comment -->"], ans: 2 },
            { q: "4. What is the correct extension for Python files?", options: [".pt", ".pyth", ".py", ".pyt"], ans: 2 },
            { q: "5. What will print(2 ** 3) output?", options: ["6", "8", "9", "5"], ans: 1 },
            { q: "6. Which function is used to get input from the user?", options: ["get()", "input()", "read()", "scan()"], ans: 1 },
            { q: "7. What is the result of 10 // 3?", options: ["3.33", "3", "1", "0"], ans: 1 },
            { q: "8. How do you start a function in Python?", options: ["function myFunc():", "def myFunc():", "create myFunc():", "void myFunc():"], ans: 1 },
            { q: "9. Is Python case-sensitive?", options: ["Yes", "No", "Only in functions", "Only in variables"], ans: 0 },
            { q: "10. What does the len() function do?", options: ["Returns length", "Converts to list", "Finds index", "Sorts items"], ans: 0 }
        ]
    },
    {
        moduleName: "Module 2: Python Data Structures",
        questions: [
            { q: "11. How do you create an empty dictionary?", options: ["{}", "[]", "()", "dict()"], ans: 0 },
            { q: "12. What method adds an element to the end of a list?", options: ["add()", "insert()", "append()", "extend()"], ans: 2 },
            { q: "13. Which structure allows unique elements only?", options: ["List", "Tuple", "Set", "Dictionary"], ans: 2 },
            { q: "14. How do you access the value of 'key' in dict 'd'?", options: ["d['key']", "d.key", "d(key)", "d[0]"], ans: 0 },
            { q: "15. What does pop() do on a list?", options: ["Removes first item", "Removes last item", "Deletes the list", "Sorts the list"], ans: 1 },
            { q: "16. Are keys in a dictionary mutable or immutable?", options: ["Mutable", "Immutable", "Both", "None"], ans: 1 },
            { q: "17. What is list slicing syntax?", options: ["list[start, end]", "list[start:end]", "list(start, end)", "list.slice(start, end)"], ans: 1 },
            { q: "18. How do you combine two lists?", options: ["list1 & list2", "list1 + list2", "list1 - list2", "list1 * list2"], ans: 1 },
            { q: "19. Can a tuple contain another tuple?", options: ["Yes", "No", "Only if empty", "Only integers"], ans: 0 },
            { q: "20. What does clear() do to a set?", options: ["Deletes it", "Removes all elements", "Sorts it", "Finds duplicates"], ans: 1 }
        ]
    },
    {
        moduleName: "Module 3: Python Object-Oriented Programming",
        questions: [
            { q: "21. Which keyword creates a class?", options: ["def", "object", "class", "struct"], ans: 2 },
            { q: "22. What is the constructor method in Python?", options: ["__init__", "__main__", "constructor", "start"], ans: 0 },
            { q: "23. What represents the instance of the class in methods?", options: ["this", "self", "instance", "object"], ans: 1 },
            { q: "24. Does Python support multiple inheritance?", options: ["Yes", "No", "Only through interfaces", "Only in Python 2"], ans: 0 },
            { q: "25. How do you access a parent class method?", options: ["parent()", "super()", "base()", "this()"], ans: 1 },
            { q: "26. What makes a variable private in Python class conventionally?", options: ["__var", "private var", "-var", "var_"], ans: 0 },
            { q: "27. What is method overriding?", options: ["Redefining parent method", "Same method name different params", "Deleting method", "Copying method"], ans: 0 },
            { q: "28. Can you instantiate an abstract class?", options: ["Yes", "No", "Only in __main__", "Depends on OS"], ans: 1 },
            { q: "29. What decorator is used for static methods?", options: ["@static", "@classmethod", "@staticmethod", "@class"], ans: 2 },
            { q: "30. What is polymorphism?", options: ["Many forms", "Data hiding", "Inheriting attributes", "Code generation"], ans: 0 }
        ]
    },
    {
        moduleName: "Module 4: Advanced Python (Decorators, Generators, Modules)",
        questions: [
            { q: "31. What keyword is used to yield values in a generator?", options: ["return", "yield", "give", "produce"], ans: 1 },
            { q: "32. What is a decorator in Python?", options: ["A function modifying another function", "A UI component", "A class type", "A comment"], ans: 0 },
            { q: "33. How do you import a module?", options: ["include math", "require math", "import math", "use math"], ans: 2 },
            { q: "34. What does *args do in a function definition?", options: ["Pass keyword args", "Pass variable number of positional args", "Deletes args", "Copies args"], ans: 1 },
            { q: "35. What does **kwargs stand for?", options: ["Keyword arguments", "Key arguments", "Known arguments", "Kilobyte arguments"], ans: 0 },
            { q: "36. What is a lambda function?", options: ["Named function", "Anonymous single-expression function", "Generator", "Class method"], ans: 1 },
            { q: "37. Which method is used to iterate over a generator?", options: ["next()", "iter()", "loop()", "move()"], ans: 0 },
            { q: "38. What is the use of the 'pass' statement?", options: ["Skip loop", "Null operation placeholder", "Exit function", "Throw error"], ans: 1 },
            { q: "39. What exception is raised when a generator is exhausted?", options: ["StopIteration", "IndexError", "ValueError", "EndError"], ans: 0 },
            { q: "40. How to handle exceptions in Python?", options: ["try/catch", "try/except", "do/catch", "handle/except"], ans: 1 }
        ]
    },
    {
        moduleName: "Module 5: Algorithms & Standard Library",
        questions: [
            { q: "41. Which library is used for regular expressions?", options: ["regex", "re", "rgx", "exp"], ans: 1 },
            { q: "42. What is the time complexity of looking up a key in a dict?", options: ["O(n)", "O(log n)", "O(1)", "O(n^2)"], ans: 2 },
            { q: "43. What does sorted() do?", options: ["Sorts in place", "Returns new sorted list", "Deletes duplicates", "Reverses list"], ans: 1 },
            { q: "44. How to read a file line by line?", options: ["file.readline()", "file.readlines()", "for line in file:", "All of the above"], ans: 3 },
            { q: "45. Which module handles JSON data?", options: ["json", "js", "xml", "dict"], ans: 0 },
            { q: "46. What does math.ceil(3.2) return?", options: ["3", "4", "3.2", "4.0"], ans: 1 },
            { q: "47. How do you open a file for writing?", options: ["open('f', 'r')", "open('f', 'w')", "open('f', 'a')", "open('f', 'x')"], ans: 1 },
            { q: "48. What does os.listdir() do?", options: ["Deletes directory", "Lists files in directory", "Creates directory", "Changes directory"], ans: 1 },
            { q: "49. Which sorting algorithm does Python's sort() use?", options: ["QuickSort", "MergeSort", "Timsort", "BubbleSort"], ans: 2 },
            { q: "50. What does the map() function do?", options: ["Filters array", "Applies function to iterable", "Reduces array", "Draws a map"], ans: 1 }
        ]
    }
];

const javaTests = [
    {
        moduleName: "Module 1: Java Basics",
        questions: [
            { q: "1. Who invented Java?", options: ["Dennis Ritchie", "James Gosling", "Bjarne Stroustrup", "Guido van Rossum"], ans: 1 },
            { q: "2. What is the extension of compiled Java classes?", options: [".java", ".class", ".exe", ".jar"], ans: 1 },
            { q: "3. What is the entry point of a Java program?", options: ["start()", "run()", "main()", "init()"], ans: 2 },
            { q: "4. Which is not a primitive data type?", options: ["int", "boolean", "String", "char"], ans: 2 },
            { q: "5. What size is a Java 'int'?", options: ["16-bit", "32-bit", "64-bit", "8-bit"], ans: 1 },
            { q: "6. How do you print text to console?", options: ["echo", "printf", "System.out.println", "print"], ans: 2 },
            { q: "7. Which keyword declares a constant?", options: ["const", "final", "static", "readonly"], ans: 1 },
            { q: "8. Is Java platform-independent?", options: ["Yes", "No", "Only on Windows", "Only on Linux"], ans: 0 },
            { q: "9. What does JVM stand for?", options: ["Java Variable Machine", "Java Virtual Machine", "Java Visual Machine", "Java Version Manager"], ans: 1 },
            { q: "10. What is a 'char' enclosed in?", options: ["Double quotes", "Single quotes", "No quotes", "Backticks"], ans: 1 }
        ]
    },
    {
        moduleName: "Module 2: Java Object-Oriented Programming",
        questions: [
            { q: "11. What keyword creates an object?", options: ["create", "alloc", "new", "make"], ans: 2 },
            { q: "12. What prevents a class from being subclassed?", options: ["static", "final", "private", "sealed"], ans: 1 },
            { q: "13. What represents the current object?", options: ["super", "current", "this", "self"], ans: 2 },
            { q: "14. Does Java support multiple inheritance of classes?", options: ["Yes", "No", "Only for abstract classes", "Only in Java 8+"], ans: 1 },
            { q: "15. How do you implement an interface?", options: ["extends", "implements", "uses", "inherits"], ans: 1 },
            { q: "16. What is method overloading?", options: ["Same name, different parameters", "Same name, different return type only", "Different name, same parameters", "Overriding parent method"], ans: 0 },
            { q: "17. What is an abstract class?", options: ["Class with no methods", "Class that cannot be instantiated", "Class without variables", "A final class"], ans: 1 },
            { q: "18. Which access modifier is most restrictive?", options: ["public", "protected", "private", "default"], ans: 2 },
            { q: "19. Can interface have default methods?", options: ["No", "Yes, since Java 8", "Only static methods", "Only variables"], ans: 1 },
            { q: "20. What is encapsulation?", options: ["Data hiding", "Code reusability", "Polymorphism", "Inheritance"], ans: 0 }
        ]
    },
    {
        moduleName: "Module 3: Java Collections Framework",
        questions: [
            { q: "21. Which interface does ArrayList implement?", options: ["Set", "Map", "List", "Queue"], ans: 2 },
            { q: "22. Which collection maintains unique elements?", options: ["List", "Set", "Map", "Array"], ans: 1 },
            { q: "23. How are Map elements stored?", options: ["Sequentially", "As Key-Value pairs", "In a tree", "Randomly"], ans: 1 },
            { q: "24. Which is synchronized?", options: ["ArrayList", "Vector", "LinkedList", "HashSet"], ans: 1 },
            { q: "25. Which map implementation maintains insertion order?", options: ["HashMap", "TreeMap", "LinkedHashMap", "HashTable"], ans: 2 },
            { q: "26. What does Iterator do?", options: ["Sorts collection", "Traverses collection", "Deletes collection", "Copies collection"], ans: 1 },
            { q: "27. What happens if you put a duplicate key in a HashMap?", options: ["Throws exception", "Ignores it", "Overwrites old value", "Adds as new entry"], ans: 2 },
            { q: "28. Can TreeSet contain null?", options: ["Yes", "No", "Depends on type", "Only one null"], ans: 1 },
            { q: "29. Which queue uses FIFO?", options: ["PriorityQueue", "LinkedList", "ArrayDeque", "All standard queues"], ans: 3 },
            { q: "30. What method gets the size of an ArrayList?", options: ["length()", "size()", "count()", "getLength()"], ans: 1 }
        ]
    },
    {
        moduleName: "Module 4: Multithreading & Exceptions",
        questions: [
            { q: "31. How to start a thread?", options: ["run()", "start()", "execute()", "init()"], ans: 1 },
            { q: "32. Which exception is checked?", options: ["NullPointerException", "ArithmeticException", "IOException", "ArrayIndexOutOfBoundsException"], ans: 2 },
            { q: "33. What block executes regardless of exception?", options: ["try", "catch", "finally", "throw"], ans: 2 },
            { q: "34. How do you implement a thread?", options: ["Extend Thread", "Implement Runnable", "Both A and B", "Extend Runnable"], ans: 2 },
            { q: "35. What does the synchronized keyword do?", options: ["Makes thread fast", "Prevents race conditions", "Throws exception", "Terminates thread"], ans: 1 },
            { q: "36. Can we catch multiple exceptions in one catch block?", options: ["No", "Yes (since Java 7)", "Only runtime exceptions", "Only custom exceptions"], ans: 1 },
            { q: "37. What method pauses a thread?", options: ["pause()", "stop()", "sleep()", "wait()"], ans: 2 },
            { q: "38. What is a deadlock?", options: ["Thread crash", "Threads waiting indefinitely for each other", "Out of memory", "CPU overheat"], ans: 1 },
            { q: "39. What keyword throws an exception manually?", options: ["throws", "throw", "raise", "catch"], ans: 1 },
            { q: "40. Which class is the superclass of all exceptions?", options: ["Exception", "Error", "Throwable", "RuntimeException"], ans: 2 }
        ]
    },
    {
        moduleName: "Module 5: Java Advanced (Streams, Lambdas, File I/O)",
        questions: [
            { q: "41. What is a lambda expression in Java?", options: ["Anonymous function", "New data type", "Loop structure", "Class type"], ans: 0 },
            { q: "42. Which API processes collections functionally?", options: ["Collection API", "Stream API", "File API", "Thread API"], ans: 1 },
            { q: "43. What does map() do in Streams?", options: ["Creates a Map", "Transforms elements", "Filters elements", "Sorts elements"], ans: 1 },
            { q: "44. How to filter a stream?", options: ["filter()", "exclude()", "remove()", "select()"], ans: 0 },
            { q: "45. Which class reads characters from a file?", options: ["FileInputStream", "FileReader", "File", "DataInputStream"], ans: 1 },
            { q: "46. What does transient keyword mean?", options: ["Variable is static", "Variable is not serialized", "Variable is synchronized", "Variable is final"], ans: 1 },
            { q: "47. Which is a functional interface?", options: ["Runnable", "List", "Map", "Thread"], ans: 0 },
            { q: "48. What is the Optional class used for?", options: ["Multithreading", "Avoiding NullPointerException", "Sorting", "File I/O"], ans: 1 },
            { q: "49. How to collect stream results to a List?", options: ["toList()", "collect(Collectors.toList())", "assemble()", "gather()"], ans: 1 },
            { q: "50. Which package contains standard IO classes?", options: ["java.util", "java.net", "java.io", "java.lang"], ans: 2 }
        ]
    }
];

const cTests = [
    {
        moduleName: "Module 1: C Basics",
        questions: [
            { q: "1. Who developed C?", options: ["Bjarne Stroustrup", "Dennis Ritchie", "Ken Thompson", "James Gosling"], ans: 1 },
            { q: "2. Which symbol starts a preprocessor directive?", options: ["@", "#", "$", "%"], ans: 1 },
            { q: "3. What is the size of char in C?", options: ["1 byte", "2 bytes", "4 bytes", "Depends on OS"], ans: 0 },
            { q: "4. How to print an integer?", options: ["%c", "%f", "%d", "%s"], ans: 2 },
            { q: "5. What returns from main() by default on success?", options: ["1", "-1", "0", "null"], ans: 2 },
            { q: "6. Which is a valid variable name?", options: ["1var", "_var", "var-name", "int"], ans: 1 },
            { q: "7. What does the '&' operator do?", options: ["Multiplication", "Logical AND", "Address of", "Pointer dereference"], ans: 2 },
            { q: "8. Is C an object-oriented language?", options: ["Yes", "No", "Partially", "With plugins"], ans: 1 },
            { q: "9. How to write a single-line comment in C99?", options: ["//", "/*", "#", "--"], ans: 0 },
            { q: "10. What does sizeof() return?", options: ["Value", "Address", "Size in bytes", "Data type"], ans: 2 }
        ]
    },
    {
        moduleName: "Module 2: Control Flow & Operators",
        questions: [
            { q: "11. Which loop checks condition at the end?", options: ["for", "while", "do-while", "foreach"], ans: 2 },
            { q: "12. What does 'break' do?", options: ["Skips iteration", "Exits loop/switch", "Stops program", "Pauses execution"], ans: 1 },
            { q: "13. What is the ternary operator?", options: ["if-else", "? :", "&& ||", "++ --"], ans: 1 },
            { q: "14. Which is the equality operator?", options: ["=", "==", "===", "=>"], ans: 1 },
            { q: "15. What happens if a switch case has no break?", options: ["Syntax error", "Fall-through to next case", "Exits switch", "Loop runs again"], ans: 1 },
            { q: "16. Which operator has highest precedence?", options: ["+", "*", "()", "="], ans: 2 },
            { q: "17. What does 'continue' do?", options: ["Exits loop", "Skips rest of current iteration", "Restarts program", "Goes to main"], ans: 1 },
            { q: "18. Can 'if' execute without curly braces?", options: ["Yes, only one statement", "No, never", "Only in functions", "Depends on compiler"], ans: 0 },
            { q: "19. What is x++?", options: ["Pre-increment", "Post-increment", "Addition", "Syntax error"], ans: 1 },
            { q: "20. What is 5 % 2?", options: ["2.5", "2", "1", "0"], ans: 2 }
        ]
    },
    {
        moduleName: "Module 3: Arrays & Strings",
        questions: [
            { q: "21. Arrays are ___ indexed.", options: ["0", "1", "-1", "Depends"], ans: 0 },
            { q: "22. How to declare an array of 10 ints?", options: ["int arr[10];", "array int arr[10];", "int[10] arr;", "int arr(10);"], ans: 0 },
            { q: "23. What character terminates a C string?", options: ["\\n", "\\t", "\\0", "\\r"], ans: 2 },
            { q: "24. Which function finds string length?", options: ["length()", "len()", "strlen()", "size()"], ans: 2 },
            { q: "25. How to copy string s2 into s1?", options: ["s1 = s2;", "strcpy(s1, s2);", "copy(s1, s2);", "strcat(s1, s2);"], ans: 1 },
            { q: "26. What happens if array index is out of bounds?", options: ["Compilation error", "Undefined behavior", "Returns 0", "Resizes array"], ans: 1 },
            { q: "27. Can array size be changed after declaration?", options: ["Yes", "No", "Only if static", "Only character arrays"], ans: 1 },
            { q: "28. What does strcat() do?", options: ["Compares strings", "Copies strings", "Concatenates strings", "Finds length"], ans: 2 },
            { q: "29. In a 2D array arr[3][4], how many elements?", options: ["7", "12", "34", "1"], ans: 1 },
            { q: "30. What is the format specifier for a string?", options: ["%c", "%d", "%s", "%x"], ans: 2 }
        ]
    },
    {
        moduleName: "Module 4: Pointers & Memory",
        questions: [
            { q: "31. What is a pointer?", options: ["A variable that stores a value", "A variable that stores a memory address", "A function", "A keyword"], ans: 1 },
            { q: "32. How to declare a pointer to int?", options: ["int ptr;", "int *ptr;", "pointer int ptr;", "int &ptr;"], ans: 1 },
            { q: "33. What operator dereferences a pointer?", options: ["&", "*", "->", "."], ans: 1 },
            { q: "34. Which function allocates uninitialized memory?", options: ["calloc()", "realloc()", "malloc()", "free()"], ans: 2 },
            { q: "35. How to free allocated memory?", options: ["delete", "remove()", "clear()", "free()"], ans: 3 },
            { q: "36. What is a Null pointer?", options: ["Points to garbage", "Points to 0 / NULL", "Uninitialized pointer", "Pointer to array"], ans: 1 },
            { q: "37. What does calloc() do that malloc() doesn't?", options: ["Allocates faster", "Initializes memory to zero", "Frees memory", "Resizes memory"], ans: 1 },
            { q: "38. What is a wild pointer?", options: ["Pointer to NULL", "Uninitialized pointer", "Pointer to function", "Pointer to pointer"], ans: 1 },
            { q: "39. How to access structure members via pointer?", options: [".", "*", "->", "&"], ans: 2 },
            { q: "40. Can you perform pointer arithmetic?", options: ["Yes", "No", "Only addition", "Only with floats"], ans: 0 }
        ]
    },
    {
        moduleName: "Module 5: Functions, Structs & File I/O",
        questions: [
            { q: "41. What keyword defines a structure?", options: ["structure", "record", "struct", "class"], ans: 2 },
            { q: "42. How do you pass an array to a function?", options: ["By value", "By reference (pointer)", "Not possible", "By duplicate"], ans: 1 },
            { q: "43. What is a union?", options: ["Like struct but shares memory for all members", "Joins strings", "Merges arrays", "Synchronizes threads"], ans: 0 },
            { q: "44. How to open a file?", options: ["file.open()", "fopen()", "open()", "read()"], ans: 1 },
            { q: "45. What mode opens a file for reading?", options: ["w", "r", "a", "x"], ans: 1 },
            { q: "46. Which function reads formatted input from a file?", options: ["printf", "scanf", "fscanf", "fprintf"], ans: 2 },
            { q: "47. How to close a file?", options: ["close()", "fclose()", "end()", "exit()"], ans: 1 },
            { q: "48. What is a recursive function?", options: ["Returns void", "Calls itself", "Has no parameters", "Only uses global variables"], ans: 1 },
            { q: "49. Can a function return a pointer?", options: ["Yes", "No", "Only to arrays", "Only to ints"], ans: 0 },
            { q: "50. What does EOF stand for?", options: ["End of File", "Error of File", "Exit on Failure", "Execute Output File"], ans: 0 }
        ]
    }
];

// Helper to get tests by subject
function getTestsBySubject(subject) {
    if (subject === 'python') return pythonTests;
    if (subject === 'java') return javaTests;
    if (subject === 'c') return cTests;
    return [];
}
