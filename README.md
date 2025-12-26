# Algorithm Visualizer

A comprehensive C++ implementation of common algorithms with step-by-step visualization and performance metrics.

## Features

### Sorting Algorithms
- **Bubble Sort** - O(n²) time, O(1) space
- **Selection Sort** - O(n²) time, O(1) space  
- **Insertion Sort** - O(n²) time, O(1) space
- **Merge Sort** - O(n log n) time, O(n) space
- **Quick Sort** - O(n log n) avg, O(n²) worst, O(log n) space
- **Heap Sort** - O(n log n) time, O(1) space

### Searching Algorithms
- **Linear Search** - O(n) time, O(1) space
- **Binary Search** - O(log n) time, O(1) space

### Graph Traversal
- **Depth First Search (DFS)** - O(V + E) time, O(V) space
- **Breadth First Search (BFS)** - O(V + E) time, O(V) space

### Performance Metrics
- Real-time comparison counting
- Swap/operation tracking
- Memory access monitoring
- Execution time measurement
- Big O complexity display

## Quick Start

```bash
# Clone or download the project
# Compile and run
make run

# Or compile manually
g++ -std=c++17 -O2 -o algorithm_visualizer algorithm_visualizer.cpp
./algorithm_visualizer
```

## Project Structure

```
algorithm_visualizer/
├── algorithm_visualizer.cpp    # Main C++ implementation
├── Makefile                   # Build configuration
├── COMPILE.md                 # Detailed compilation guide
├── README.md                  # This file
└── web/                       # Web-based visualizer
    ├── index.html
    ├── style.css
    └── app.js
```

## Usage

### Interactive Menu System

The program provides an intuitive menu-driven interface:

1. **Select Algorithm** - Choose from sorting, searching, or graph traversal
2. **Input Data** - Generate random arrays or input custom data
3. **Execute & Analyze** - Run algorithms with real-time metrics
4. **Compare Performance** - Analyze different algorithms on same data

### Example Session

```
========================================
       Algorithm Visualizer Menu       
========================================
1.  Bubble Sort
2.  Selection Sort
3.  Insertion Sort
[...]
Enter your choice: 1

Running Bubble Sort...
Description: Compares adjacent elements and swaps them if wrong order
Time Complexity: O(n²)
Space Complexity: O(1)

Original array: [64, 34, 25, 12, 22, 11, 90]
Sorted array:   [11, 12, 22, 25, 34, 64, 90]

=== Performance Metrics ===
Comparisons: 21
Swaps: 18
Array Access: 42
Execution Time: 156 microseconds
===========================
```

## Advanced Features

### Custom Data Input
- Random array generation with configurable size/range
- Manual array input for specific test cases
- Preset examples for algorithm comparison

### Performance Analysis
- Detailed operation counting
- Memory access tracking
- Microsecond-precision timing
- Complexity verification

### Educational Value
- Step-by-step algorithm descriptions
- Time/space complexity analysis
- Real-world performance comparison
- Code structure demonstration

## GUI Versions (Optional)

The project supports optional GUI implementations:

### SFML Version
```bash
# Install SFML
sudo apt install libsfml-dev  # Ubuntu
brew install sfml             # macOS

# Compile GUI version
make sfml
```

### SDL2 Version
```bash
# Install SDL2
sudo apt install libsdl2-dev  # Ubuntu
brew install sdl2             # macOS

# Compile GUI version
make sdl
```

## Web Version

A web-based interactive visualizer is also included:
- Open `web/index.html` in your browser
- Visual animations of algorithms
- Interactive controls and customization
- Real-time performance metrics

## Educational Applications

Perfect for:
- **Computer Science Students** - Understanding algorithm mechanics
- **Interview Preparation** - Practicing common algorithms  
- **Performance Analysis** - Comparing algorithm efficiency
- **Teaching** - Demonstrating algorithmic concepts

## Requirements

- **C++17** compatible compiler (GCC 7+, Clang 5+, MSVC 2017+)
- **Standard Library** (no external dependencies for console version)
- **Optional**: SFML or SDL2 for GUI versions

## Contributing

This project is designed to be educational and extensible:

1. Add new algorithms following the base `Algorithm` class pattern
2. Implement visualization callbacks for step-by-step display
3. Extend performance metrics for specific algorithm characteristics
4. Add new data structures (trees, heaps, etc.)

## License

Open source project - feel free to use for educational purposes.

## Performance Benchmarks

Typical performance on modern hardware (example array size 1000):

| Algorithm | Comparisons | Time (μs) | Best Case | Worst Case |
|-----------|-------------|-----------|-----------|------------|
| Bubble | ~500K | ~2000 | O(n) | O(n²) |
| Selection | ~500K | ~1800 | O(n²) | O(n²) |
| Insertion | ~250K | ~1000 | O(n) | O(n²) |
| Merge | ~10K | ~200 | O(n log n) | O(n log n) |
| Quick | ~12K | ~150 | O(n log n) | O(n²) |
| Heap | ~15K | ~180 | O(n log n) | O(n log n) |

*Results vary by hardware and compiler optimizations*
