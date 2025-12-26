#ifndef ALGORITHM_VISUALIZER_H
#define ALGORITHM_VISUALIZER_H

#include <iostream>
#include <vector>
#include <algorithm>
#include <queue>
#include <stack>
#include <chrono>
#include <iomanip>
#include <string>
#include <functional>

// Performance metrics structure
struct PerformanceMetrics {
    int comparisons = 0;
    int swaps = 0;
    int arrayAccess = 0;
    std::chrono::microseconds executionTime{0};

    void reset() {
        comparisons = 0;
        swaps = 0;
        arrayAccess = 0;
        executionTime = std::chrono::microseconds{0};
    }

    void print() const {
        std::cout << "\n=== Performance Metrics ===" << std::endl;
        std::cout << "Comparisons: " << comparisons << std::endl;
        std::cout << "Swaps: " << swaps << std::endl;
        std::cout << "Array Access: " << arrayAccess << std::endl;
        std::cout << "Execution Time: " << executionTime.count() << " microseconds" << std::endl;
        std::cout << "===========================\n" << std::endl;
    }
};

// Base class for all algorithms
class Algorithm {
protected:
    PerformanceMetrics* metrics;
    std::function<void()> visualizationCallback;

public:
    Algorithm(PerformanceMetrics* m = nullptr) : metrics(m) {}
    virtual ~Algorithm() = default;

    void setVisualizationCallback(std::function<void()> callback) {
        visualizationCallback = callback;
    }

    virtual std::string getName() const = 0;
    virtual std::string getTimeComplexity() const = 0;
    virtual std::string getSpaceComplexity() const = 0;
    virtual std::string getDescription() const = 0;
};

// =============================================================================
// SORTING ALGORITHMS
// =============================================================================

class BubbleSort : public Algorithm {
public:
    BubbleSort(PerformanceMetrics* m = nullptr) : Algorithm(m) {}

    void sort(std::vector<int>& arr) {
        auto start = std::chrono::high_resolution_clock::now();
        if (metrics) metrics->reset();

        int n = arr.size();

        for (int i = 0; i < n - 1; i++) {
            bool swapped = false;

            for (int j = 0; j < n - i - 1; j++) {
                if (metrics) metrics->comparisons++;
                if (metrics) metrics->arrayAccess += 2;

                if (arr[j] > arr[j + 1]) {
                    std::swap(arr[j], arr[j + 1]);
                    if (metrics) metrics->swaps++;
                    swapped = true;
                }

                // Visualization callback
                if (visualizationCallback) {
                    visualizationCallback();
                }
            }

            // If no swapping occurred, array is already sorted
            if (!swapped) break;
        }

        auto end = std::chrono::high_resolution_clock::now();
        if (metrics) {
            metrics->executionTime = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
        }
    }

    std::string getName() const override { return "Bubble Sort"; }
    std::string getTimeComplexity() const override { return "O(n²)"; }
    std::string getSpaceComplexity() const override { return "O(1)"; }
    std::string getDescription() const override { 
        return "Compares adjacent elements and swaps them if they are in the wrong order"; 
    }
};

class SelectionSort : public Algorithm {
public:
    SelectionSort(PerformanceMetrics* m = nullptr) : Algorithm(m) {}

    void sort(std::vector<int>& arr) {
        auto start = std::chrono::high_resolution_clock::now();
        if (metrics) metrics->reset();

        int n = arr.size();

        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;

            for (int j = i + 1; j < n; j++) {
                if (metrics) metrics->comparisons++;
                if (metrics) metrics->arrayAccess += 2;

                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }

                if (visualizationCallback) {
                    visualizationCallback();
                }
            }

            if (minIdx != i) {
                std::swap(arr[minIdx], arr[i]);
                if (metrics) metrics->swaps++;
            }
        }

        auto end = std::chrono::high_resolution_clock::now();
        if (metrics) {
            metrics->executionTime = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
        }
    }

    std::string getName() const override { return "Selection Sort"; }
    std::string getTimeComplexity() const override { return "O(n²)"; }
    std::string getSpaceComplexity() const override { return "O(1)"; }
    std::string getDescription() const override { 
        return "Finds the minimum element and places it at the beginning"; 
    }
};

class InsertionSort : public Algorithm {
public:
    InsertionSort(PerformanceMetrics* m = nullptr) : Algorithm(m) {}

    void sort(std::vector<int>& arr) {
        auto start = std::chrono::high_resolution_clock::now();
        if (metrics) metrics->reset();

        int n = arr.size();

        for (int i = 1; i < n; i++) {
            int key = arr[i];
            int j = i - 1;

            if (metrics) metrics->arrayAccess++;

            while (j >= 0 && arr[j] > key) {
                if (metrics) metrics->comparisons++;
                if (metrics) metrics->arrayAccess += 2;

                arr[j + 1] = arr[j];
                j--;

                if (metrics) metrics->swaps++;

                if (visualizationCallback) {
                    visualizationCallback();
                }
            }

            if (j >= 0 && metrics) metrics->comparisons++;
            arr[j + 1] = key;
        }

        auto end = std::chrono::high_resolution_clock::now();
        if (metrics) {
            metrics->executionTime = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
        }
    }

    std::string getName() const override { return "Insertion Sort"; }
    std::string getTimeComplexity() const override { return "O(n²)"; }
    std::string getSpaceComplexity() const override { return "O(1)"; }
    std::string getDescription() const override { 
        return "Builds the sorted array one element at a time"; 
    }
};

class MergeSort : public Algorithm {
public:
    MergeSort(PerformanceMetrics* m = nullptr) : Algorithm(m) {}

    void sort(std::vector<int>& arr) {
        auto start = std::chrono::high_resolution_clock::now();
        if (metrics) metrics->reset();

        mergeSort(arr, 0, arr.size() - 1);

        auto end = std::chrono::high_resolution_clock::now();
        if (metrics) {
            metrics->executionTime = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
        }
    }

private:
    void mergeSort(std::vector<int>& arr, int left, int right) {
        if (left < right) {
            int mid = left + (right - left) / 2;

            mergeSort(arr, left, mid);
            mergeSort(arr, mid + 1, right);
            merge(arr, left, mid, right);
        }
    }

    void merge(std::vector<int>& arr, int left, int mid, int right) {
        std::vector<int> temp(right - left + 1);
        int i = left, j = mid + 1, k = 0;

        while (i <= mid && j <= right) {
            if (metrics) metrics->comparisons++;
            if (metrics) metrics->arrayAccess += 2;

            if (arr[i] <= arr[j]) {
                temp[k++] = arr[i++];
            } else {
                temp[k++] = arr[j++];
            }

            if (visualizationCallback) {
                visualizationCallback();
            }
        }

        while (i <= mid) {
            temp[k++] = arr[i++];
            if (metrics) metrics->arrayAccess++;
        }

        while (j <= right) {
            temp[k++] = arr[j++];
            if (metrics) metrics->arrayAccess++;
        }

        for (int i = 0; i < k; i++) {
            arr[left + i] = temp[i];
            if (metrics) metrics->swaps++;
        }
    }

public:
    std::string getName() const override { return "Merge Sort"; }
    std::string getTimeComplexity() const override { return "O(n log n)"; }
    std::string getSpaceComplexity() const override { return "O(n)"; }
    std::string getDescription() const override { 
        return "Divides array into halves and merges them in sorted order"; 
    }
};

class QuickSort : public Algorithm {
public:
    QuickSort(PerformanceMetrics* m = nullptr) : Algorithm(m) {}

    void sort(std::vector<int>& arr) {
        auto start = std::chrono::high_resolution_clock::now();
        if (metrics) metrics->reset();

        quickSort(arr, 0, arr.size() - 1);

        auto end = std::chrono::high_resolution_clock::now();
        if (metrics) {
            metrics->executionTime = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
        }
    }

private:
    void quickSort(std::vector<int>& arr, int low, int high) {
        if (low < high) {
            int pi = partition(arr, low, high);

            quickSort(arr, low, pi - 1);
            quickSort(arr, pi + 1, high);
        }
    }

    int partition(std::vector<int>& arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;

        if (metrics) metrics->arrayAccess++;

        for (int j = low; j < high; j++) {
            if (metrics) metrics->comparisons++;
            if (metrics) metrics->arrayAccess += 2;

            if (arr[j] < pivot) {
                i++;
                std::swap(arr[i], arr[j]);
                if (metrics) metrics->swaps++;
            }

            if (visualizationCallback) {
                visualizationCallback();
            }
        }

        std::swap(arr[i + 1], arr[high]);
        if (metrics) metrics->swaps++;

        return i + 1;
    }

public:
    std::string getName() const override { return "Quick Sort"; }
    std::string getTimeComplexity() const override { return "O(n log n) avg, O(n²) worst"; }
    std::string getSpaceComplexity() const override { return "O(log n)"; }
    std::string getDescription() const override { 
        return "Partitions array around a pivot element"; 
    }
};

class HeapSort : public Algorithm {
public:
    HeapSort(PerformanceMetrics* m = nullptr) : Algorithm(m) {}

    void sort(std::vector<int>& arr) {
        auto start = std::chrono::high_resolution_clock::now();
        if (metrics) metrics->reset();

        int n = arr.size();

        // Build heap (rearrange array)
        for (int i = n / 2 - 1; i >= 0; i--) {
            heapify(arr, n, i);
        }

        // Extract elements from heap one by one
        for (int i = n - 1; i > 0; i--) {
            std::swap(arr[0], arr[i]);
            if (metrics) metrics->swaps++;

            heapify(arr, i, 0);

            if (visualizationCallback) {
                visualizationCallback();
            }
        }

        auto end = std::chrono::high_resolution_clock::now();
        if (metrics) {
            metrics->executionTime = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
        }
    }

private:
    void heapify(std::vector<int>& arr, int n, int i) {
        int largest = i;
        int left = 2 * i + 1;
        int right = 2 * i + 2;

        if (left < n) {
            if (metrics) metrics->comparisons++;
            if (metrics) metrics->arrayAccess += 2;

            if (arr[left] > arr[largest]) {
                largest = left;
            }
        }

        if (right < n) {
            if (metrics) metrics->comparisons++;
            if (metrics) metrics->arrayAccess += 2;

            if (arr[right] > arr[largest]) {
                largest = right;
            }
        }

        if (largest != i) {
            std::swap(arr[i], arr[largest]);
            if (metrics) metrics->swaps++;

            heapify(arr, n, largest);
        }
    }

public:
    std::string getName() const override { return "Heap Sort"; }
    std::string getTimeComplexity() const override { return "O(n log n)"; }
    std::string getSpaceComplexity() const override { return "O(1)"; }
    std::string getDescription() const override { 
        return "Uses a binary heap data structure to sort elements"; 
    }
};

// =============================================================================
// SEARCHING ALGORITHMS
// =============================================================================

class LinearSearch : public Algorithm {
public:
    LinearSearch(PerformanceMetrics* m = nullptr) : Algorithm(m) {}

    int search(const std::vector<int>& arr, int target) {
        auto start = std::chrono::high_resolution_clock::now();
        if (metrics) metrics->reset();

        for (int i = 0; i < arr.size(); i++) {
            if (metrics) metrics->comparisons++;
            if (metrics) metrics->arrayAccess++;

            if (arr[i] == target) {
                auto end = std::chrono::high_resolution_clock::now();
                if (metrics) {
                    metrics->executionTime = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
                }
                return i;
            }

            if (visualizationCallback) {
                visualizationCallback();
            }
        }

        auto end = std::chrono::high_resolution_clock::now();
        if (metrics) {
            metrics->executionTime = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
        }

        return -1;
    }

    std::string getName() const override { return "Linear Search"; }
    std::string getTimeComplexity() const override { return "O(n)"; }
    std::string getSpaceComplexity() const override { return "O(1)"; }
    std::string getDescription() const override { 
        return "Searches for target by checking each element sequentially"; 
    }
};

class BinarySearch : public Algorithm {
public:
    BinarySearch(PerformanceMetrics* m = nullptr) : Algorithm(m) {}

    int search(const std::vector<int>& arr, int target) {
        auto start = std::chrono::high_resolution_clock::now();
        if (metrics) metrics->reset();

        int left = 0, right = arr.size() - 1;

        while (left <= right) {
            int mid = left + (right - left) / 2;

            if (metrics) metrics->comparisons++;
            if (metrics) metrics->arrayAccess++;

            if (arr[mid] == target) {
                auto end = std::chrono::high_resolution_clock::now();
                if (metrics) {
                    metrics->executionTime = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
                }
                return mid;
            }

            if (metrics) metrics->comparisons++;
            if (metrics) metrics->arrayAccess++;

            if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }

            if (visualizationCallback) {
                visualizationCallback();
            }
        }

        auto end = std::chrono::high_resolution_clock::now();
        if (metrics) {
            metrics->executionTime = std::chrono::duration_cast<std::chrono::microseconds>(end - start);
        }

        return -1;
    }

    std::string getName() const override { return "Binary Search"; }
    std::string getTimeComplexity() const override { return "O(log n)"; }
    std::string getSpaceComplexity() const override { return "O(1)"; }
    std::string getDescription() const override { 
        return "Searches in sorted array by dividing search space in half"; 
    }
};

// =============================================================================
// GRAPH TRAVERSAL ALGORITHMS
// =============================================================================

class DFS : public Algorithm {
public:
    DFS(PerformanceMetrics* m = nullptr) : Algorithm(m) {}

    std::vector<int> traverseRecursive(const std::vector<std::vector<int>>& graph, int start) {
        auto startTime = std::chrono::high_resolution_clock::now();
        if (metrics) metrics->reset();

        std::vector<bool> visited(graph.size(), false);
        std::vector<int> result;

        dfsRecursive(graph, visited, start, result);

        auto end = std::chrono::high_resolution_clock::now();
        if (metrics) {
            metrics->executionTime = std::chrono::duration_cast<std::chrono::microseconds>(end - startTime);
        }

        return result;
    }

    std::vector<int> traverseIterative(const std::vector<std::vector<int>>& graph, int start) {
        auto startTime = std::chrono::high_resolution_clock::now();
        if (metrics) metrics->reset();

        std::vector<bool> visited(graph.size(), false);
        std::vector<int> result;
        std::stack<int> stack;

        stack.push(start);

        while (!stack.empty()) {
            int node = stack.top();
            stack.pop();

            if (!visited[node]) {
                visited[node] = true;
                result.push_back(node);

                if (metrics) metrics->comparisons++;

                // Add neighbors to stack (in reverse order to maintain left-to-right traversal)
                for (int i = graph[node].size() - 1; i >= 0; i--) {
                    int neighbor = graph[node][i];
                    if (!visited[neighbor]) {
                        stack.push(neighbor);
                    }
                }

                if (visualizationCallback) {
                    visualizationCallback();
                }
            }
        }

        auto end = std::chrono::high_resolution_clock::now();
        if (metrics) {
            metrics->executionTime = std::chrono::duration_cast<std::chrono::microseconds>(end - startTime);
        }

        return result;
    }

private:
    void dfsRecursive(const std::vector<std::vector<int>>& graph, std::vector<bool>& visited, 
                     int node, std::vector<int>& result) {
        visited[node] = true;
        result.push_back(node);

        if (metrics) metrics->comparisons++;

        for (int neighbor : graph[node]) {
            if (!visited[neighbor]) {
                dfsRecursive(graph, visited, neighbor, result);
            }
        }

        if (visualizationCallback) {
            visualizationCallback();
        }
    }

public:
    std::string getName() const override { return "Depth First Search"; }
    std::string getTimeComplexity() const override { return "O(V + E)"; }
    std::string getSpaceComplexity() const override { return "O(V)"; }
    std::string getDescription() const override { 
        return "Explores as far as possible along each branch before backtracking"; 
    }
};

class BFS : public Algorithm {
public:
    BFS(PerformanceMetrics* m = nullptr) : Algorithm(m) {}

    std::vector<int> traverse(const std::vector<std::vector<int>>& graph, int start) {
        auto startTime = std::chrono::high_resolution_clock::now();
        if (metrics) metrics->reset();

        std::vector<bool> visited(graph.size(), false);
        std::vector<int> result;
        std::queue<int> queue;

        visited[start] = true;
        queue.push(start);

        while (!queue.empty()) {
            int node = queue.front();
            queue.pop();
            result.push_back(node);

            if (metrics) metrics->comparisons++;

            for (int neighbor : graph[node]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.push(neighbor);
                }
            }

            if (visualizationCallback) {
                visualizationCallback();
            }
        }

        auto end = std::chrono::high_resolution_clock::now();
        if (metrics) {
            metrics->executionTime = std::chrono::duration_cast<std::chrono::microseconds>(end - startTime);
        }

        return result;
    }

    std::string getName() const override { return "Breadth First Search"; }
    std::string getTimeComplexity() const override { return "O(V + E)"; }
    std::string getSpaceComplexity() const override { return "O(V)"; }
    std::string getDescription() const override { 
        return "Explores all neighbors at current depth before moving to next depth"; 
    }
};

// =============================================================================
// ALGORITHM VISUALIZER CLASS
// =============================================================================

class AlgorithmVisualizer {
private:
    PerformanceMetrics metrics;
    std::vector<int> originalData;
    std::vector<int> workingData;

public:
    void printMenu() {
        std::cout << "\n========================================" << std::endl;
        std::cout << "       Algorithm Visualizer Menu       " << std::endl;
        std::cout << "========================================" << std::endl;
        std::cout << "1.  Bubble Sort" << std::endl;
        std::cout << "2.  Selection Sort" << std::endl;
        std::cout << "3.  Insertion Sort" << std::endl;
        std::cout << "4.  Merge Sort" << std::endl;
        std::cout << "5.  Quick Sort" << std::endl;
        std::cout << "6.  Heap Sort" << std::endl;
        std::cout << "7.  Linear Search" << std::endl;
        std::cout << "8.  Binary Search" << std::endl;
        std::cout << "9.  Depth First Search" << std::endl;
        std::cout << "10. Breadth First Search" << std::endl;
        std::cout << "11. Generate Random Array" << std::endl;
        std::cout << "12. Input Custom Array" << std::endl;
        std::cout << "13. Print Current Array" << std::endl;
        std::cout << "0.  Exit" << std::endl;
        std::cout << "========================================" << std::endl;
        std::cout << "Enter your choice: ";
    }

    void generateRandomArray(int size = 20, int maxValue = 100) {
        originalData.clear();
        originalData.resize(size);

        srand(time(nullptr));
        for (int& val : originalData) {
            val = rand() % maxValue + 1;
        }

        workingData = originalData;

        std::cout << "Generated random array of size " << size << std::endl;
        printArray(originalData);
    }

    void inputCustomArray() {
        std::cout << "Enter array size: ";
        int size;
        std::cin >> size;

        originalData.clear();
        originalData.resize(size);

        std::cout << "Enter " << size << " elements: ";
        for (int& val : originalData) {
            std::cin >> val;
        }

        workingData = originalData;

        std::cout << "Input array:" << std::endl;
        printArray(originalData);
    }

    void printArray(const std::vector<int>& arr) {
        std::cout << "Array: [";
        for (int i = 0; i < arr.size(); i++) {
            std::cout << arr[i];
            if (i < arr.size() - 1) std::cout << ", ";
        }
        std::cout << "]" << std::endl;
    }

    void runSortingAlgorithm(int choice) {
        if (workingData.empty()) {
            std::cout << "No data available. Please generate or input an array first." << std::endl;
            return;
        }

        workingData = originalData; // Reset to original data

        std::unique_ptr<Algorithm> algorithm;

        switch (choice) {
            case 1: algorithm = std::make_unique<BubbleSort>(&metrics); break;
            case 2: algorithm = std::make_unique<SelectionSort>(&metrics); break;
            case 3: algorithm = std::make_unique<InsertionSort>(&metrics); break;
            case 4: algorithm = std::make_unique<MergeSort>(&metrics); break;
            case 5: algorithm = std::make_unique<QuickSort>(&metrics); break;
            case 6: algorithm = std::make_unique<HeapSort>(&metrics); break;
            default: 
                std::cout << "Invalid sorting algorithm choice." << std::endl;
                return;
        }

        std::cout << "\nRunning " << algorithm->getName() << "..." << std::endl;
        std::cout << "Description: " << algorithm->getDescription() << std::endl;
        std::cout << "Time Complexity: " << algorithm->getTimeComplexity() << std::endl;
        std::cout << "Space Complexity: " << algorithm->getSpaceComplexity() << std::endl;

        std::cout << "\nOriginal array:" << std::endl;
        printArray(originalData);

        // Sort the array
        if (auto sortAlg = dynamic_cast<BubbleSort*>(algorithm.get())) {
            sortAlg->sort(workingData);
        } else if (auto sortAlg = dynamic_cast<SelectionSort*>(algorithm.get())) {
            sortAlg->sort(workingData);
        } else if (auto sortAlg = dynamic_cast<InsertionSort*>(algorithm.get())) {
            sortAlg->sort(workingData);
        } else if (auto sortAlg = dynamic_cast<MergeSort*>(algorithm.get())) {
            sortAlg->sort(workingData);
        } else if (auto sortAlg = dynamic_cast<QuickSort*>(algorithm.get())) {
            sortAlg->sort(workingData);
        } else if (auto sortAlg = dynamic_cast<HeapSort*>(algorithm.get())) {
            sortAlg->sort(workingData);
        }

        std::cout << "\nSorted array:" << std::endl;
        printArray(workingData);

        metrics.print();
    }

    void runSearchAlgorithm(int choice) {
        if (workingData.empty()) {
            std::cout << "No data available. Please generate or input an array first." << std::endl;
            return;
        }

        int target;
        std::cout << "Enter target value to search: ";
        std::cin >> target;

        std::unique_ptr<Algorithm> algorithm;

        switch (choice) {
            case 7: algorithm = std::make_unique<LinearSearch>(&metrics); break;
            case 8: 
                algorithm = std::make_unique<BinarySearch>(&metrics);
                // Sort array for binary search
                std::sort(workingData.begin(), workingData.end());
                std::cout << "Array sorted for binary search:" << std::endl;
                printArray(workingData);
                break;
            default:
                std::cout << "Invalid search algorithm choice." << std::endl;
                return;
        }

        std::cout << "\nRunning " << algorithm->getName() << "..." << std::endl;
        std::cout << "Description: " << algorithm->getDescription() << std::endl;
        std::cout << "Time Complexity: " << algorithm->getTimeComplexity() << std::endl;
        std::cout << "Space Complexity: " << algorithm->getSpaceComplexity() << std::endl;

        int result = -1;
        if (auto searchAlg = dynamic_cast<LinearSearch*>(algorithm.get())) {
            result = searchAlg->search(workingData, target);
        } else if (auto searchAlg = dynamic_cast<BinarySearch*>(algorithm.get())) {
            result = searchAlg->search(workingData, target);
        }

        if (result != -1) {
            std::cout << "\nTarget " << target << " found at index " << result << std::endl;
        } else {
            std::cout << "\nTarget " << target << " not found in the array" << std::endl;
        }

        metrics.print();
    }

    void runGraphTraversal(int choice) {
        // Create sample graph for demonstration
        std::vector<std::vector<int>> graph = {
            {1, 2},       // Node 0 connected to 1, 2
            {0, 3, 4},    // Node 1 connected to 0, 3, 4
            {0, 5},       // Node 2 connected to 0, 5
            {1},          // Node 3 connected to 1
            {1, 5},       // Node 4 connected to 1, 5
            {2, 4}        // Node 5 connected to 2, 4
        };

        std::cout << "\nSample Graph Adjacency List:" << std::endl;
        for (int i = 0; i < graph.size(); i++) {
            std::cout << "Node " << i << ": ";
            for (int neighbor : graph[i]) {
                std::cout << neighbor << " ";
            }
            std::cout << std::endl;
        }

        int startNode;
        std::cout << "\nEnter starting node (0-" << graph.size()-1 << "): ";
        std::cin >> startNode;

        if (startNode < 0 || startNode >= graph.size()) {
            std::cout << "Invalid starting node." << std::endl;
            return;
        }

        std::unique_ptr<Algorithm> algorithm;
        std::vector<int> result;

        switch (choice) {
            case 9: {
                algorithm = std::make_unique<DFS>(&metrics);
                auto dfsAlg = dynamic_cast<DFS*>(algorithm.get());
                result = dfsAlg->traverseIterative(graph, startNode);
                break;
            }
            case 10: {
                algorithm = std::make_unique<BFS>(&metrics);
                auto bfsAlg = dynamic_cast<BFS*>(algorithm.get());
                result = bfsAlg->traverse(graph, startNode);
                break;
            }
            default:
                std::cout << "Invalid graph traversal choice." << std::endl;
                return;
        }

        std::cout << "\nRunning " << algorithm->getName() << "..." << std::endl;
        std::cout << "Description: " << algorithm->getDescription() << std::endl;
        std::cout << "Time Complexity: " << algorithm->getTimeComplexity() << std::endl;
        std::cout << "Space Complexity: " << algorithm->getSpaceComplexity() << std::endl;

        std::cout << "\nTraversal order: ";
        for (int i = 0; i < result.size(); i++) {
            std::cout << result[i];
            if (i < result.size() - 1) std::cout << " -> ";
        }
        std::cout << std::endl;

        metrics.print();
    }

    void run() {
        std::cout << "Welcome to Algorithm Visualizer!" << std::endl;
        std::cout << "This program demonstrates various algorithms with performance metrics." << std::endl;

        // Generate initial random array
        generateRandomArray(10, 50);

        int choice;
        do {
            printMenu();
            std::cin >> choice;

            switch (choice) {
                case 1: case 2: case 3: case 4: case 5: case 6:
                    runSortingAlgorithm(choice);
                    break;
                case 7: case 8:
                    runSearchAlgorithm(choice);
                    break;
                case 9: case 10:
                    runGraphTraversal(choice);
                    break;
                case 11: {
                    int size, maxVal;
                    std::cout << "Enter array size: ";
                    std::cin >> size;
                    std::cout << "Enter maximum value: ";
                    std::cin >> maxVal;
                    generateRandomArray(size, maxVal);
                    break;
                }
                case 12:
                    inputCustomArray();
                    break;
                case 13:
                    if (!workingData.empty()) {
                        std::cout << "\nCurrent ";
                        printArray(workingData);
                    } else {
                        std::cout << "No array available." << std::endl;
                    }
                    break;
                case 0:
                    std::cout << "Thank you for using Algorithm Visualizer!" << std::endl;
                    break;
                default:
                    std::cout << "Invalid choice. Please try again." << std::endl;
            }

        } while (choice != 0);
    }
};

#endif // ALGORITHM_VISUALIZER_H

// =============================================================================
// MAIN FUNCTION
// =============================================================================

int main() {
    AlgorithmVisualizer visualizer;
    visualizer.run();
    return 0;
}
