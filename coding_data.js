
const pythonCodingProblems = [
    { 
        title: "Dijkstra's Algorithm", 
        level: "Hard",
        desc: "Find the shortest path in a weighted graph starting from a given node. Use a priority queue for efficiency.", 
        placeholder: "import heapq\n\ndef dijkstra(graph, start):\n    # Write your logic here using a priority queue\n    pass", 
        validation: (c) => c.includes("heapq") && (c.includes("distances") || c.includes("dist")),
        debugHints: ["Ensure you are using a priority queue (heapq)", "Update distances only if a shorter path is found", "Check neighbors of the current node"]
    },
    { 
        title: "0/1 Knapsack Problem", 
        level: "Hard",
        desc: "Solve the 0/1 Knapsack problem using dynamic programming to find the maximum value that fits in weight W.", 
        placeholder: "def knapsack(W, wt, val, n):\n    # Initialize DP table and implement the logic\n    pass", 
        validation: (c) => c.includes("dp") && c.includes("max"),
        debugHints: ["Use a 2D array for DP states", "The recurrence relation is dp[i][w] = max(val[i-1] + dp[i-1][w-wt[i-1]], dp[i-1][w])", "Initialize the DP table with zeros"]
    },
    { 
        title: "Custom Decorator", 
        level: "Medium",
        desc: "Create a decorator 'log_time' that measures and prints the execution time of a function.", 
        placeholder: "import time\n\ndef log_time(func):\n    # Create a wrapper function to measure execution time\n    pass", 
        validation: (c) => c.includes("@") && c.includes("wrapper"),
        debugHints: ["Use time.time() to measure duration", "The wrapper must return the result of the original function", "Don't forget to return the wrapper function itself"]
    },
    {
        title: "Palindrome Checker",
        level: "Easy",
        desc: "Check if a string is a palindrome, ignoring case and non-alphanumeric characters.",
        placeholder: "def is_palindrome(s):\n    # Your logic here\n    return False",
        validation: (c) => c.includes("replace") || c.includes("join") || c.includes("[::-1]"),
        debugHints: ["Use [::-1] for easy string reversal", "isalnum() can help filter characters", "Convert to lower case for consistency"]
    },
    {
        title: "FizzBuzz",
        level: "Easy",
        desc: "Print numbers 1 to N. For multiples of 3, print 'Fizz'. For multiples of 5, print 'Buzz'. For both, 'FizzBuzz'.",
        placeholder: "def fizzbuzz(n):\n    # Loop from 1 to N and check conditions\n    pass",
        validation: (c) => c.includes("% 3") && c.includes("% 5"),
        debugHints: ["Check for both 3 and 5 first", "Use if-elif-else structure", "The range should end at n+1"]
    },
    {
        title: "Binary Search",
        level: "Easy",
        desc: "Find the index of a target value in a sorted array using the binary search algorithm.",
        placeholder: "def binary_search(arr, target):\n    # Implement iterative or recursive binary search\n    return -1",
        validation: (c) => c.includes("mid") && c.includes("//"),
        debugHints: ["Always update low/high to avoid infinite loops", "Ensure the array is sorted before searching", "Return -1 if target not found"]
    },
    {
        title: "Merge Two Sorted Lists",
        level: "Medium",
        desc: "Merge two sorted lists into one sorted list without using built-in sort functions.",
        placeholder: "def merge_lists(l1, l2):\n    # Merge logic here\n    return []",
        validation: (c) => c.includes("while") && (c.includes("append") || c.includes("result")),
        debugHints: ["Use two pointers starting at index 0", "Compare elements and append the smaller one", "Append remaining elements at the end"]
    },
    {
        title: "Longest Common Prefix",
        level: "Easy",
        desc: "Find the longest common prefix string amongst an array of strings.",
        placeholder: "def longestCommonPrefix(strs):\n    # Find the prefix shared by all strings\n    return ''",
        validation: (c) => c.includes("prefix") || c.includes("range"),
        debugHints: ["Vertical scanning is often efficient", "Check the length of each string to avoid index errors", "Return early if prefix becomes empty"]
    },
    {
        title: "Valid Parentheses",
        level: "Medium",
        desc: "Given a string containing just '(', ')', '{', '}', '[' and ']', determine if the input string is valid.",
        placeholder: "def isValid(s):\n    # Use a stack to track openings\n    return False",
        validation: (c) => c.includes("stack") || c.includes("pop"),
        debugHints: ["Use a dictionary for bracket mapping", "Push openers to stack, pop for closers", "Check if stack is empty at the end"]
    },
    {
        title: "Reverse Linked List",
        level: "Medium",
        desc: "Reverse a singly linked list. Assume a Node class exists with 'val' and 'next'.",
        placeholder: "def reverseList(head):\n    # In-place linked list reversal\n    return None",
        validation: (c) => c.includes("prev") || c.includes("curr"),
        debugHints: ["Save 'next' pointer before changing curr.next", "Move prev and curr one step forward each iteration", "The last non-null node (prev) is the new head"]
    },
    {
        title: "Maximum Subarray",
        level: "Medium",
        desc: "Find the contiguous subarray with the largest sum (Kadane's Algorithm).",
        placeholder: "def maxSubArray(nums):\n    # Kadane's logic here\n    return 0",
        validation: (c) => c.includes("max"),
        debugHints: ["At each step, decide to start fresh or continue current sum", "Initialize with the first element of the array", "Keep track of the global maximum seen so far"]
    },
    {
        title: "Single Number",
        level: "Easy",
        desc: "Find the element that appears only once in an array where every other element appears twice.",
        placeholder: "def singleNumber(nums):\n    # Bitwise approach is most efficient\n    return 0",
        validation: (c) => c.includes("^"),
        debugHints: ["XORing a number with itself results in 0", "XORing with 0 returns the number", "The order of XORing doesn't matter"]
    },
    {
        title: "Climbing Stairs",
        level: "Easy",
        desc: "Find how many distinct ways you can climb to the top of a staircase with N steps, taking 1 or 2 steps at a time.",
        placeholder: "def climbStairs(n):\n    # Dynamic Programming or recursion\n    return 0",
        validation: (c) => c.includes("ways") || c.includes("dp"),
        debugHints: ["The formula is ways(n) = ways(n-1) + ways(n-2)", "Use dynamic programming or memoization for speed", "Base cases are 1 step = 1 way, 2 steps = 2 ways"]
    },
    {
        title: "Intersection of Two Arrays",
        level: "Easy",
        desc: "Compute the intersection of two arrays. Each element in the result must be unique.",
        placeholder: "def intersection(nums1, nums2):\n    # Use Sets for O(1) lookups\n    return []",
        validation: (c) => c.includes("set"),
        debugHints: ["Sets in Python provide O(1) lookups", "Use the '&' operator for set intersection", "Convert the result back to a list"]
    },
    {
        title: "Pascal's Triangle",
        level: "Easy",
        desc: "Generate the first N rows of Pascal's triangle.",
        placeholder: "def generate(numRows):\n    # Row-by-row construction\n    return []",
        validation: (c) => c.includes("append"),
        debugHints: ["Each row starts and ends with 1", "Inner elements are sum of two elements above", "Use a nested loop"]
    },
    {
        title: "Move Zeroes",
        level: "Easy",
        desc: "Move all 0's to the end of an array while maintaining the relative order of non-zero elements.",
        placeholder: "def moveZeroes(nums):\n    # Do this in-place\n    pass",
        validation: (c) => c.includes("zero") || c.includes("nums"),
        debugHints: ["Use a pointer to track where the next non-zero should go", "Fill the rest of the array with zeroes", "Try to minimize swap operations"]
    },
    {
        title: "Power of Two",
        level: "Easy",
        desc: "Determine if a given integer is a power of two.",
        placeholder: "def isPowerOfTwo(n):\n    # Logic here\n    return False",
        validation: (c) => c.includes("&") || c.includes("while"),
        debugHints: ["If n is power of 2, n & (n-1) is 0", "Powers of 2 have only one bit set to 1", "Don't forget to check if n is positive"]
    },
    {
        title: "Missing Number",
        level: "Easy",
        desc: "Given an array containing n distinct numbers from 0 to n, find the one that is missing.",
        placeholder: "def missingNumber(nums):\n    # Mathematical or Bitwise approach\n    return 0",
        validation: (c) => c.includes("sum") || c.includes("^"),
        debugHints: ["Sum of first N integers is n*(n+1)/2", "Calculate expected sum minus actual sum", "Handles arrays of any size efficiently"]
    },
    {
        title: "First Unique Character",
        level: "Easy",
        desc: "Find the index of the first non-repeating character in a string. Return -1 if not found.",
        placeholder: "def firstUniqChar(s):\n    # Count frequencies and return first unique\n    return -1",
        validation: (c) => c.includes("count") || c.includes("dict"),
        debugHints: ["Use a dictionary or collections.Counter to count hits", "Iterate the string a second time to find the first count of 1", "Return index 'i' if count is 1"]
    },
    {
        title: "Sum of Two Integers",
        level: "Medium",
        desc: "Calculate the sum of two integers without using + or - operators.",
        placeholder: "def getSum(a, b):\n    # Bitwise XOR and AND logic\n    return 0",
        validation: (c) => c.includes("^") && c.includes("&"),
        debugHints: ["Use ^ for addition without carry", "Use & with a left shift (<<) for carry", "Continue until carry is 0"]
    },
    {
        title: "Best Time to Buy/Sell Stock",
        level: "Easy",
        desc: "Find the maximum profit you can achieve by buying on one day and selling on a different day.",
        placeholder: "def maxProfit(prices):\n    # One-pass optimization\n    return 0",
        validation: (c) => c.includes("min") || c.includes("profit"),
        debugHints: ["Track the lowest price seen so far", "Calculate profit if sold at current price", "Update max_profit if current is better"]
    },
    {
        title: "Isomorphic Strings",
        level: "Medium",
        desc: "Determine if two strings are isomorphic (characters in s can be replaced to get t).",
        placeholder: "def isIsomorphic(s, t):\n    # Mapping logic\n    return False",
        validation: (c) => c.includes("dict") || c.includes("map"),
        debugHints: ["Map each char in s to char in t", "Ensure no two chars in s map to the same char in t", "Check lengths first"]
    },
    {
        title: "Valid Anagram",
        level: "Easy",
        desc: "Determine if two strings are anagrams of each other.",
        placeholder: "def isAnagram(s, t):\n    # Frequency comparison\n    return False",
        validation: (c) => c.includes("sorted") || c.includes("Counter") || c.includes("count"),
        debugHints: ["Sorting both strings and comparing is the easiest way", "Using a frequency counter is faster (O(n))", "Compare lengths first"]
    },
    {
        title: "Happy Number",
        level: "Medium",
        desc: "Determine if a number is 'happy'. Replace it by sum of squares of digits, repeat until it reaches 1 or loops.",
        placeholder: "def isHappy(n):\n    # Loop and set logic\n    return False",
        validation: (c) => c.includes("set") || c.includes("while"),
        debugHints: ["Use a set to detect infinite loops", "Split digits using modulo and floor division", "A number is happy if the process ends in 1"]
    },
    {
        title: "Factorial Trailing Zeroes",
        level: "Medium",
        desc: "Find the number of trailing zeroes in N factorial (N!).",
        placeholder: "def trailingZeroes(n):\n    # Efficiency is key (O(log N))\n    return 0",
        validation: (c) => c.includes("5"),
        debugHints: ["Zeroes are created by pairs of 2 and 5", "There are always more 2s than 5s, so just count 5s", "Don't forget that 25 has two factors of 5"]
    }
];

const javaCodingProblems = [
    { 
        title: "Generic Stack", 
        level: "Medium",
        desc: "Implement a thread-safe generic Stack class in Java that handles push and pop operations.", 
        placeholder: "import java.util.*;\n\npublic class MyStack<T> {\n    // Implement thread-safe push and pop\n}", 
        validation: (c) => c.includes("<T>") && c.includes("synchronized"),
        debugHints: ["Use 'synchronized' for thread safety", "Check if items.isEmpty() before removing", "Use generics <T> correctly"]
    },
    {
        title: "LRU Cache Implementation",
        level: "Hard",
        desc: "Implement a Least Recently Used (LRU) cache using LinkedHashMap with a fixed capacity.",
        placeholder: "import java.util.LinkedHashMap;\n\npublic class LRUCache<K, V> extends LinkedHashMap<K, V> {\n    // Extend and override necessary methods\n}",
        validation: (c) => c.includes("LinkedHashMap") && c.includes("removeEldestEntry"),
        debugHints: ["Extend LinkedHashMap", "The third constructor parameter 'true' enables access-order", "Override removeEldestEntry to enforce capacity"]
    },
    {
        title: "Producer-Consumer Pattern",
        level: "Hard",
        desc: "Implement a simple Producer-Consumer thread pattern using the BlockingQueue interface.",
        placeholder: "import java.util.concurrent.*;\n\npublic class PCPattern {\n    // Implement produce and consume logic\n}",
        validation: (c) => c.includes("BlockingQueue"),
        debugHints: ["Use LinkedBlockingQueue for simplicity", "The put() method blocks if the queue is full", "The take() method blocks if the queue is empty"]
    },
    {
        title: "Reverse a String",
        level: "Easy",
        desc: "Write a Java method to reverse a given string without using the built-in reverse() function.",
        placeholder: "public String reverse(String s) {\n    // Your code here\n    return \"\";\n}",
        validation: (c) => c.includes("char"),
        debugHints: ["Use two pointers (start and end)", "Swap characters until pointers meet", "StringBuilder is also a good alternative"]
    },
    {
        title: "Selection Sort",
        level: "Easy",
        desc: "Implement the Selection Sort algorithm to sort an array of integers.",
        placeholder: "public void selectionSort(int[] arr) {\n    // Implementation logic\n}",
        validation: (c) => c.includes("for"),
        debugHints: ["Keep track of the index of the minimum element", "Swap the minimum element with the first unsorted element", "Time complexity is O(n^2)"]
    },
    {
        title: "Binary Tree Inorder Traversal",
        level: "Medium",
        desc: "Implement inorder traversal of a binary tree recursively. Return a list of values.",
        placeholder: "public List<Integer> inorderTraversal(TreeNode root) {\n    // Recursive traversal\n    return new ArrayList<>();\n}",
        validation: (c) => c.includes("left") || c.includes("right"),
        debugHints: ["Visit left subtree, then root, then right subtree", "Check for null root base case", "Use a helper method to pass the list"]
    },
    {
        title: "Linked List Reversal",
        level: "Medium",
        desc: "Reverse a singly linked list in Java. Return the new head.",
        placeholder: "public ListNode reverseList(ListNode head) {\n    // Iterative reversal\n    return null;\n}",
        validation: (c) => c.includes("prev") || c.includes("curr"),
        debugHints: ["Store the next node before changing pointers", "Update pointers in each step", "Visualize the process to avoid null pointer exceptions"]
    },
    {
        title: "Singleton Pattern",
        level: "Medium",
        desc: "Create a thread-safe Singleton class with lazy initialization.",
        placeholder: "public class Singleton {\n    // Implementation of Singleton pattern\n}",
        validation: (c) => c.includes("static") && c.includes("getInstance"),
        debugHints: ["Private constructor is essential", "Instance must be static", "Double-checked locking is a more efficient alternative to synchronized method"]
    },
    {
        title: "Merge Two Sorted Arrays",
        level: "Easy",
        desc: "Merge two sorted arrays into a new sorted array.",
        placeholder: "public int[] merge(int[] a, int[] b) {\n    // Your merge logic\n    return new int[0];\n}",
        validation: (c) => c.includes("while") || c.includes("for"),
        debugHints: ["Compare elements from both arrays", "Increment indices carefully", "Don't forget to copy remaining elements from either array"]
    },
    {
        title: "Stream Filter and Map",
        level: "Medium",
        desc: "Use Java Streams to filter a list of strings by length > 3 and convert them to uppercase.",
        placeholder: "import java.util.stream.*;\npublic List<String> process(List<String> list) {\n    // Stream pipeline logic\n    return null;\n}",
        validation: (c) => c.includes(".filter") || c.includes(".map"),
        debugHints: ["Use .stream() to start the pipeline", "Use .filter(s -> s.length() > 3)", "Use .collect(Collectors.toList()) to finish"]
    },
    {
        title: "Two Sum",
        level: "Easy",
        desc: "Find two numbers in an array that add up to a specific target. Return their indices.",
        placeholder: "public int[] twoSum(int[] nums, int target) {\n    // HashMap for O(n) complexity\n    return null;\n}",
        validation: (c) => c.includes("Map") || c.includes("HashMap"),
        debugHints: ["Store the complement (target - current) in the map", "The key should be the number and value its index", "Hash maps provide O(1) lookup speed"]
    },
    {
        title: "Valid Anagram",
        level: "Easy",
        desc: "Check if two strings are anagrams using a character frequency array.",
        placeholder: "public boolean isAnagram(String s, String t) {\n    // Character counting logic\n    return false;\n}",
        validation: (c) => c.includes("count") || c.includes("array"),
        debugHints: ["Use an array of size 26 for English letters", "Increment count for string S, decrement for string T", "All counts must be zero in the end"]
    },
    {
        title: "Max Depth of Binary Tree",
        level: "Easy",
        desc: "Find the maximum depth (height) of a binary tree.",
        placeholder: "public int maxDepth(TreeNode root) {\n    // Recursive depth calculation\n    return 0;\n}",
        validation: (c) => c.includes("Math.max") || c.includes("Depth"),
        debugHints: ["Base case: null node has depth 0", "Result is 1 + max(leftDepth, rightDepth)", "This is a simple recursive traversal"]
    },
    {
        title: "Invert Binary Tree",
        level: "Easy",
        desc: "Invert a binary tree (swap left and right children for all nodes).",
        placeholder: "public TreeNode invertTree(TreeNode root) {\n    // Swap logic here\n    return root;\n}",
        validation: (c) => c.includes("left") && c.includes("right"),
        debugHints: ["Use a temporary variable to swap children", "Recurse on the left and right children", "Return the current node after swapping"]
    },
    {
        title: "Kth Largest Element",
        level: "Medium",
        desc: "Find the kth largest element in an unsorted array using a Min-PriorityQueue.",
        placeholder: "public int findKthLargest(int[] nums, int k) {\n    // Min-heap logic\n    return 0;\n}",
        validation: (c) => c.includes("PriorityQueue"),
        debugHints: ["A Min-Heap of size K will keep the K largest elements", "The root (peek) will be the kth largest", "Standard PriorityQueue in Java is a Min-Heap"]
    },
    {
        title: "Valid Parentheses",
        level: "Easy",
        desc: "Check if a string with brackets is valid using a Stack.",
        placeholder: "public boolean isValid(String s) {\n    // Stack processing\n    return false;\n}",
        validation: (c) => c.includes("Stack"),
        debugHints: ["Push openers, verify closers", "Use a switch or if-else for mapping", "Handle the case where stack is empty during pop"]
    },
    {
        title: "House Robber",
        level: "Medium",
        desc: "Find the maximum amount of money you can rob without robbing two adjacent houses (Dynamic Programming).",
        placeholder: "public int rob(int[] nums) {\n    // DP relation\n    return 0;\n}",
        validation: (c) => c.includes("Math.max") || c.includes("dp"),
        debugHints: ["Track the maximum profit for the previous two houses", "Decision: rob current house + (i-2) vs skip current + (i-1)", "This is similar to Fibonacci with a twist"]
    },
    {
        title: "Move Zeroes",
        level: "Easy",
        desc: "Move all 0's to the end of an array in-place without copying.",
        placeholder: "public void moveZeroes(int[] nums) {\n    // In-place shifting\n}",
        validation: (c) => c.includes("pos") || c.includes("for"),
        debugHints: ["Iterate and move all non-zero elements to the front", "Fill the remaining indices with zero", "Use a single pass to be efficient"]
    },
    {
        title: "Plus One",
        level: "Easy",
        desc: "Add one to a number represented as an array of digits.",
        placeholder: "public int[] plusOne(int[] digits) {\n    // Handle carries\n    return digits;\n}",
        validation: (c) => c.includes("9") || c.includes("carry"),
        debugHints: ["If digit is < 9, increment and return", "If digit is 9, it becomes 0 and you continue to the next", "If all are 9, create a new array with 1 at index 0"]
    },
    {
        title: "Sqrt(x)",
        level: "Medium",
        desc: "Implement int sqrt(int x) using binary search.",
        placeholder: "public int mySqrt(int x) {\n    // Binary search logic\n    return 0;\n}",
        validation: (c) => c.includes("mid"),
        debugHints: ["Use long to avoid overflow when squaring mid", "Check if mid*mid == x, < x, or > x", "The result is the 'right' boundary after the loop"]
    },
    {
        title: "Merge Sorted Lists",
        level: "Easy",
        desc: "Merge two sorted linked lists into one.",
        placeholder: "public ListNode mergeTwoLists(ListNode l1, ListNode l2) {\n    // Link manipulation\n    return null;\n}",
        validation: (c) => c.includes("next"),
        debugHints: ["Use a dummy node to simplify the head pointer", "Compare current nodes of both lists", "Link the remaining nodes once one list is exhausted"]
    },
    {
        title: "Remove Duplicates",
        level: "Easy",
        desc: "Remove duplicates from a sorted array in-place. Return the new length.",
        placeholder: "public int removeDuplicates(int[] nums) {\n    // Two-pointer logic\n    return 0;\n}",
        validation: (c) => c.includes("i") && c.includes("j"),
        debugHints: ["Use two pointers 'i' (slow) and 'j' (fast)", "Increment 'i' only when a new value is found", "Return i+1 as the count of unique elements"]
    },
    {
        title: "Contains Duplicate",
        level: "Easy",
        desc: "Check if an array contains any duplicate elements using a HashSet.",
        placeholder: "public boolean containsDuplicate(int[] nums) {\n    // Set-based lookup\n    return false;\n}",
        validation: (c) => c.includes("Set") || c.includes("HashSet"),
        debugHints: ["The add() method returns false if the element already exists", "Sets provide average O(1) time for insertion/lookup", "Loop once through the array"]
    },
    {
        title: "Best Time to Buy/Sell Stock II",
        level: "Easy",
        desc: "Find the maximum profit you can achieve (multiple transactions allowed).",
        placeholder: "public int maxProfit(int[] prices) {\n    // Greedy summation of profits\n    return 0;\n}",
        validation: (c) => c.includes("prices[i]"),
        debugHints: ["Add profit every time the price goes up", "You don't need complex logic, just check the next day", "Sum up all positive differences"]
    },
    {
        title: "Factorial Recursion",
        level: "Easy",
        desc: "Calculate factorial of N using recursion.",
        placeholder: "public int factorial(int n) {\n    // Base case and recursive call\n    return 1;\n}",
        validation: (c) => c.includes("factorial"),
        debugHints: ["Base case is n <= 1", "Recursive step is n * factorial(n-1)", "Be careful with large N to avoid stack overflow"]
    }
];

const cCodingProblems = [
    { 
        title: "Custom malloc", 
        level: "Hard",
        desc: "Implement a basic memory allocator 'my_malloc' using a static 1MB char buffer pool.", 
        placeholder: "#define POOL_SIZE 1048576\nstatic char pool[POOL_SIZE];\n\nvoid* my_malloc(size_t size) {\n    // Implement pool allocation logic\n    return NULL;\n}", 
        validation: (c) => c.includes("static") && c.includes("void*"),
        debugHints: ["Keep track of an 'offset' in the static pool", "Check if the allocation exceeds POOL_SIZE", "Return a pointer to the current offset and then increment it"]
    },
    {
        title: "Linked List Reversal",
        level: "Medium",
        desc: "Write a function to reverse a singly linked list in-place using three pointers.",
        placeholder: "struct Node* reverse(struct Node* head) {\n    // In-place pointer reversal\n    return NULL;\n}",
        validation: (c) => c.includes("prev") && c.includes("curr"),
        debugHints: ["Maintain three pointers: prev, curr, and next", "Update curr->next before moving forward", "The new head will be the prev pointer after the loop"]
    },
    {
        title: "Binary Search (Recursive)",
        level: "Easy",
        desc: "Implement a recursive binary search on a sorted integer array. Return the index or -1.",
        placeholder: "int binarySearch(int arr[], int l, int r, int x) {\n    // Recursive searching logic\n    return -1;\n}",
        validation: (c) => c.includes("mid") && c.includes("binarySearch"),
        debugHints: ["Calculate mid carefully to avoid overflow", "Check the base case r >= l", "Ensure you return the result of the recursive calls"]
    },
    {
        title: "String Reverse (In-place)",
        level: "Easy",
        desc: "Reverse a C-string (null-terminated) in place without using library functions.",
        placeholder: "void reverseString(char* s) {\n    // Pointer or index-based swap\n}",
        validation: (c) => c.includes("s[") || c.includes("*s"),
        debugHints: ["First find the string length", "Swap characters from both ends using two indices", "Stop when indices cross each other"]
    },
    {
        title: "Array Max/Min",
        level: "Easy",
        desc: "Find the maximum and minimum elements in an integer array of size N.",
        placeholder: "void findMinMax(int arr[], int n, int *min, int *max) {\n    // Update min and max pointers\n}",
        validation: (c) => c.includes("*min") || c.includes("*max"),
        debugHints: ["Initialize min and max with the first element", "Pass by pointer to return two values", "Use a single loop for efficiency"]
    },
    {
        title: "Bubble Sort",
        level: "Easy",
        desc: "Implement the Bubble Sort algorithm to sort an integer array in ascending order.",
        placeholder: "void bubbleSort(int arr[], int n) {\n    // Nested loops for sorting\n}",
        validation: (c) => c.includes("for"),
        debugHints: ["Largest elements 'bubble' to the end in each pass", "The inner loop range decreases by 'i' each time", "Time complexity is O(n^2)"]
    },
    {
        title: "Factorial with Recursion",
        level: "Easy",
        desc: "Calculate the factorial of a number using a recursive C function.",
        placeholder: "long factorial(int n) {\n    // Recursive base case and step\n    return 1;\n}",
        validation: (c) => c.includes("factorial"),
        debugHints: ["Base case is n == 0", "Recursive step is n * factorial(n-1)", "Use 'long' to handle larger results"]
    },
    {
        title: "Fibonacci Series",
        level: "Easy",
        desc: "Print the first N numbers of the Fibonacci series using a loop.",
        placeholder: "void printFib(int n) {\n    // Iterative summation\n}",
        validation: (c) => c.includes("printf"),
        debugHints: ["Initialize first two terms as 0 and 1", "Next term is the sum of previous two", "Update 'a' and 'b' in each step"]
    },
    {
        title: "Check Prime Number",
        level: "Easy",
        desc: "Write a function to determine if a given integer is a prime number.",
        placeholder: "int isPrime(int n) {\n    // Divisibility check loop\n    return 1;\n}",
        validation: (c) => c.includes("%"),
        debugHints: ["Check divisibility from 2 up to sqrt(n)", "Return 0 (false) if divisible by any number", "Numbers <= 1 are not prime"]
    },
    {
        title: "Swap without Third Variable",
        level: "Easy",
        desc: "Swap two integer values without using a temporary variable.",
        placeholder: "void swap(int *a, int *b) {\n    // Arithmetic or Bitwise XOR\n}",
        validation: (c) => c.includes("*a") || c.includes("*b"),
        debugHints: ["Method 1: a = a + b, b = a - b, a = a - b", "Method 2: Bitwise XOR operations", "Be careful with integer overflow in the addition method"]
    },
    {
        title: "String Length (Manual)",
        level: "Easy",
        desc: "Find the length of a string without using the strlen() function.",
        placeholder: "int manualStrlen(char* s) {\n    // Loop until null terminator\n    return 0;\n}",
        validation: (c) => c.includes("\\0"),
        debugHints: ["C strings always end with a null character", "Use a while loop to increment count", "Don't count the null terminator in the length"]
    },
    {
        title: "Check Even or Odd",
        level: "Easy",
        desc: "Determine if a number is even or odd using the modulo operator.",
        placeholder: "void checkEvenOdd(int n) {\n    // Modulo check\n}",
        validation: (c) => c.includes("%"),
        debugHints: ["Even numbers are divisible by 2 with no remainder", "Odd numbers have a remainder of 1", "A bitwise n & 1 is also a fast way to check"]
    },
    {
        title: "Matrix Addition",
        level: "Medium",
        desc: "Add two 3x3 matrices and store the result in a third matrix.",
        placeholder: "void addMatrices(int a[3][3], int b[3][3], int res[3][3]) {\n    // Nested loops for indexing\n}",
        validation: (c) => c.includes("[3][3]"),
        debugHints: ["Use nested for-loops for rows and columns", "Add elements at the same indices: res[i][j] = a[i][j] + b[i][j]", "Ensure matrix dimensions match"]
    },
    {
        title: "Palindrome String",
        level: "Easy",
        desc: "Check if a string is a palindrome in C.",
        placeholder: "int isPalindrome(char s[]) {\n    // Compare from both ends\n    return 1;\n}",
        validation: (c) => c.includes("s["),
        debugHints: ["Compare first and last characters", "Move pointers inward", "Return 0 as soon as a mismatch is found"]
    },
    {
        title: "Power of a Number",
        level: "Easy",
        desc: "Calculate the power of a number (base^exp) without using pow().",
        placeholder: "long long power(int base, int exp) {\n    // Multiplication loop\n    return 1;\n}",
        validation: (c) => c.includes("res"),
        debugHints: ["Use a loop to multiply 'res' by 'base' N times", "Handle exp = 0 case (result is 1)", "Use long long for large results"]
    },
    {
        title: "ASCII Value of Char",
        level: "Easy",
        desc: "Print the ASCII value of a character input by the user.",
        placeholder: "void printASCII(char c) {\n    // Cast and print\n}",
        validation: (c) => c.includes("%d"),
        debugHints: ["Characters in C are stored as their ASCII integer codes", "Use %d in printf to display the integer value", "Simply cast the char to an int"]
    },
    {
        title: "Sum of Digits",
        level: "Easy",
        desc: "Find the sum of all digits of a given number.",
        placeholder: "int sumDigits(int n) {\n    // Modulo and division logic\n    return 0;\n}",
        validation: (c) => c.includes("10"),
        debugHints: ["Use modulo 10 to get the last digit", "Use division by 10 to remove the last digit", "Accumulate the sum in a loop"]
    },
    {
        title: "Leap Year Check",
        level: "Easy",
        desc: "Determine if a given year is a leap year.",
        placeholder: "int isLeap(int year) {\n    // Complex conditional check\n    return 0;\n}",
        validation: (c) => c.includes("400") || c.includes("100"),
        debugHints: ["A year is leap if divisible by 4 AND (not 100 OR is 400)", "Use if-else with logical operators (&&, ||)", "Check 2000 (leap) and 2100 (not leap) as test cases"]
    },
    {
        title: "Armstrong Number",
        level: "Medium",
        desc: "Check if a 3-digit number is an Armstrong number (sum of cubes of digits equals the number).",
        placeholder: "int isArmstrong(int n) {\n    // Cube summation logic\n    return 0;\n}",
        validation: (c) => c.includes("10") || c.includes("n"),
        debugHints: ["Extract each digit", "Calculate digit^3", "Sum them up and compare with the original number"]
    },
    {
        title: "Pointer Swap",
        level: "Easy",
        desc: "Swap two integer values using pointers (Call by Reference).",
        placeholder: "void swapPtr(int *a, int *b) {\n    // Pointer dereferencing swap\n}",
        validation: (c) => c.includes("*a") && c.includes("*b"),
        debugHints: ["Use a temporary variable to hold the value of *a", "Derefrence the pointers to access and change values", "This modifies the actual variables in the caller function"]
    },
    {
        title: "Find Factor of a Number",
        level: "Easy",
        desc: "Print all factors of a positive integer N.",
        placeholder: "void printFactors(int n) {\n    // Divisibility loop\n}",
        validation: (c) => c.includes("%"),
        debugHints: ["Factors are numbers that divide N perfectly", "Iterate from 1 to N", "Display every 'i' where N % i is zero"]
    },
    {
        title: "LCM of Two Numbers",
        level: "Medium",
        desc: "Find the Least Common Multiple (LCM) of two integers.",
        placeholder: "int findLCM(int a, int b) {\n    // Find smallest common multiple\n    return 1;\n}",
        validation: (c) => c.includes("max"),
        debugHints: ["Start searching from the maximum of the two numbers", "LCM is the first number divisible by both", "Increment the search variable by 1 each time"]
    },
    {
        title: "GCD of Two Numbers",
        level: "Medium",
        desc: "Find the Greatest Common Divisor (GCD) using the Euclidean algorithm.",
        placeholder: "int findGCD(int a, int b) {\n    // Euclidean subtraction logic\n    return 1;\n}",
        validation: (c) => c.includes("while"),
        debugHints: ["Continuously subtract the smaller number from the larger", "When both numbers become equal, that value is the GCD", "The modulo-based Euclidean algorithm is even faster"]
    },
    {
        title: "Vowel or Consonant",
        level: "Easy",
        desc: "Check if a character is a vowel (a, e, i, o, u) or a consonant.",
        placeholder: "void checkVowel(char c) {\n    // Multi-condition check\n}",
        validation: (c) => c.includes("'a'") || c.includes("'A'"),
        debugHints: ["Handle both uppercase and lowercase versions", "Vowels are A, E, I, O, U", "Every other alphabetical character is a consonant"]
    },
    {
        title: "Count Number of Digits",
        level: "Easy",
        desc: "Count the number of digits in an integer.",
        placeholder: "int countDigits(int n) {\n    // Logarithmic counting\n    return 0;\n}",
        validation: (c) => c.includes("10"),
        debugHints: ["Divide by 10 in each step until result is zero", "Increment a counter in each step", "Handle n=0 as a special case if needed (1 digit)"]
    }
];

// Helper to get problems by subject
function getCodingProblemsBySubject(subject) {
    if (subject === 'python') return pythonCodingProblems;
    if (subject === 'java') return javaCodingProblems;
    if (subject === 'c') return cCodingProblems;
    return [];
}
