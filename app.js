class AlgorithmVisualizer {
    constructor() {
        this.canvas = document.getElementById('visualization-canvas');
        this.ctx = this.canvas.getContext('2d');
        this.graphSvg = document.getElementById('graph-svg');
        
        this.array = [];
        this.originalArray = [];
        this.isRunning = false;
        this.isPaused = false;
        this.speed = 5;
        this.currentAlgorithm = 'bubble';
        this.animationId = null;
        
        // Statistics
        this.stats = {
            comparisons: 0,
            operations: 0,
            arrayAccess: 0
        };
        
        // Algorithm data
        this.algorithms = {
            bubble: {
                name: "Bubble Sort",
                timeComplexity: "O(n²)",
                spaceComplexity: "O(1)",
                description: "Compares adjacent elements and swaps them if they are in the wrong order",
                type: "sorting"
            },
            selection: {
                name: "Selection Sort",
                timeComplexity: "O(n²)",
                spaceComplexity: "O(1)",
                description: "Finds the minimum element and places it at the beginning",
                type: "sorting"
            },
            insertion: {
                name: "Insertion Sort",
                timeComplexity: "O(n²)",
                spaceComplexity: "O(1)",
                description: "Builds the sorted array one element at a time",
                type: "sorting"
            },
            merge: {
                name: "Merge Sort",
                timeComplexity: "O(n log n)",
                spaceComplexity: "O(n)",
                description: "Divides array into halves and merges them in sorted order",
                type: "sorting"
            },
            quick: {
                name: "Quick Sort",
                timeComplexity: "O(n log n) avg, O(n²) worst",
                spaceComplexity: "O(log n)",
                description: "Partitions array around a pivot element",
                type: "sorting"
            },
            linear: {
                name: "Linear Search",
                timeComplexity: "O(n)",
                spaceComplexity: "O(1)",
                description: "Searches for target by checking each element sequentially",
                type: "searching"
            },
            binary: {
                name: "Binary Search",
                timeComplexity: "O(log n)",
                spaceComplexity: "O(1)",
                description: "Searches in sorted array by dividing search space in half",
                type: "searching"
            },
            dfs: {
                name: "Depth First Search",
                timeComplexity: "O(V + E)",
                spaceComplexity: "O(V)",
                description: "Explores as far as possible along each branch before backtracking",
                type: "graph"
            },
            bfs: {
                name: "Breadth First Search",
                timeComplexity: "O(V + E)",
                spaceComplexity: "O(V)",
                description: "Explores all neighbors at current depth before moving to next depth",
                type: "graph"
            }
        };
        
        this.codeSnippets = {
            bubble: `#include <iostream>
#include <vector>

class BubbleSort {
public:
    static void sort(std::vector<int>& arr) {
        int n = arr.size();
        int comparisons = 0, swaps = 0;
        
        for (int i = 0; i < n - 1; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                comparisons++;
                if (arr[j] > arr[j + 1]) {
                    std::swap(arr[j], arr[j + 1]);
                    swaps++;
                }
            }
        }
        
        std::cout << "Comparisons: " << comparisons << std::endl;
        std::cout << "Swaps: " << swaps << std::endl;
    }
};`,
            selection: `#include <iostream>
#include <vector>

class SelectionSort {
public:
    static void sort(std::vector<int>& arr) {
        int n = arr.size();
        int comparisons = 0, swaps = 0;
        
        for (int i = 0; i < n - 1; i++) {
            int minIdx = i;
            for (int j = i + 1; j < n; j++) {
                comparisons++;
                if (arr[j] < arr[minIdx]) {
                    minIdx = j;
                }
            }
            if (minIdx != i) {
                std::swap(arr[minIdx], arr[i]);
                swaps++;
            }
        }
        
        std::cout << "Comparisons: " << comparisons << std::endl;
        std::cout << "Swaps: " << swaps << std::endl;
    }
};`,
            insertion: `#include <iostream>
#include <vector>

class InsertionSort {
public:
    static void sort(std::vector<int>& arr) {
        int n = arr.size();
        int comparisons = 0, shifts = 0;
        
        for (int i = 1; i < n; i++) {
            int key = arr[i];
            int j = i - 1;
            
            while (j >= 0 && arr[j] > key) {
                comparisons++;
                arr[j + 1] = arr[j];
                shifts++;
                j--;
            }
            if (j >= 0) comparisons++;
            arr[j + 1] = key;
        }
        
        std::cout << "Comparisons: " << comparisons << std::endl;
        std::cout << "Shifts: " << shifts << std::endl;
    }
};`,
            merge: `#include <iostream>
#include <vector>

class MergeSort {
private:
    static int comparisons;
    static int merges;
    
    static void merge(std::vector<int>& arr, int left, int mid, int right) {
        std::vector<int> temp(right - left + 1);
        int i = left, j = mid + 1, k = 0;
        
        while (i <= mid && j <= right) {
            comparisons++;
            if (arr[i] <= arr[j]) {
                temp[k++] = arr[i++];
            } else {
                temp[k++] = arr[j++];
            }
            merges++;
        }
        
        while (i <= mid) {
            temp[k++] = arr[i++];
            merges++;
        }
        
        while (j <= right) {
            temp[k++] = arr[j++];
            merges++;
        }
        
        for (int i = 0; i < k; i++) {
            arr[left + i] = temp[i];
        }
    }
    
public:
    static void sort(std::vector<int>& arr) {
        comparisons = 0;
        merges = 0;
        mergeSort(arr, 0, arr.size() - 1);
        
        std::cout << "Comparisons: " << comparisons << std::endl;
        std::cout << "Merges: " << merges << std::endl;
    }
};`,
            quick: `#include <iostream>
#include <vector>

class QuickSort {
private:
    static int comparisons;
    static int swaps;
    
    static int partition(std::vector<int>& arr, int low, int high) {
        int pivot = arr[high];
        int i = low - 1;
        
        for (int j = low; j < high; j++) {
            comparisons++;
            if (arr[j] < pivot) {
                i++;
                std::swap(arr[i], arr[j]);
                swaps++;
            }
        }
        std::swap(arr[i + 1], arr[high]);
        swaps++;
        return i + 1;
    }
    
public:
    static void sort(std::vector<int>& arr) {
        comparisons = 0;
        swaps = 0;
        quickSort(arr, 0, arr.size() - 1);
        
        std::cout << "Comparisons: " << comparisons << std::endl;
        std::cout << "Swaps: " << swaps << std::endl;
    }
};`,
            linear: `#include <iostream>
#include <vector>

class LinearSearch {
public:
    static int search(const std::vector<int>& arr, int target) {
        int comparisons = 0;
        
        for (int i = 0; i < arr.size(); i++) {
            comparisons++;
            if (arr[i] == target) {
                std::cout << "Comparisons: " << comparisons << std::endl;
                return i;
            }
        }
        
        std::cout << "Comparisons: " << comparisons << std::endl;
        return -1;
    }
};`,
            binary: `#include <iostream>
#include <vector>

class BinarySearch {
public:
    static int search(const std::vector<int>& arr, int target) {
        int left = 0, right = arr.size() - 1;
        int comparisons = 0;
        
        while (left <= right) {
            int mid = left + (right - left) / 2;
            comparisons++;
            
            if (arr[mid] == target) {
                std::cout << "Comparisons: " << comparisons << std::endl;
                return mid;
            }
            
            comparisons++;
            if (arr[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        
        std::cout << "Comparisons: " << comparisons << std::endl;
        return -1;
    }
};`,
            dfs: `#include <iostream>
#include <vector>
#include <stack>

class DFS {
public:
    static void dfsRecursive(const std::vector<std::vector<int>>& graph, 
                            std::vector<bool>& visited, int node) {
        visited[node] = true;
        std::cout << node << " ";
        
        for (int neighbor : graph[node]) {
            if (!visited[neighbor]) {
                dfsRecursive(graph, visited, neighbor);
            }
        }
    }
    
    static void dfsIterative(const std::vector<std::vector<int>>& graph, int start) {
        std::vector<bool> visited(graph.size(), false);
        std::stack<int> stack;
        
        stack.push(start);
        
        while (!stack.empty()) {
            int node = stack.top();
            stack.pop();
            
            if (!visited[node]) {
                visited[node] = true;
                std::cout << node << " ";
                
                for (int neighbor : graph[node]) {
                    if (!visited[neighbor]) {
                        stack.push(neighbor);
                    }
                }
            }
        }
    }
};`,
            bfs: `#include <iostream>
#include <vector>
#include <queue>

class BFS {
public:
    static void bfs(const std::vector<std::vector<int>>& graph, int start) {
        std::vector<bool> visited(graph.size(), false);
        std::queue<int> queue;
        
        visited[start] = true;
        queue.push(start);
        
        while (!queue.empty()) {
            int node = queue.front();
            queue.pop();
            std::cout << node << " ";
            
            for (int neighbor : graph[node]) {
                if (!visited[neighbor]) {
                    visited[neighbor] = true;
                    queue.push(neighbor);
                }
            }
        }
    }
};`
        };
        
        // Initialize after DOM is ready
        setTimeout(() => {
            this.initializeEventListeners();
            this.generateRandomArray();
            this.updateAlgorithmInfo();
        }, 100);
    }
    
    initializeEventListeners() {
        // Control buttons
        const startBtn = document.getElementById('start-btn');
        const pauseBtn = document.getElementById('pause-btn');
        const stepBtn = document.getElementById('step-btn');
        const resetBtn = document.getElementById('reset-btn');
        
        if (startBtn) startBtn.addEventListener('click', () => this.startVisualization());
        if (pauseBtn) pauseBtn.addEventListener('click', () => this.pauseVisualization());
        if (stepBtn) stepBtn.addEventListener('click', () => this.stepVisualization());
        if (resetBtn) resetBtn.addEventListener('click', () => this.resetVisualization());
        
        // Speed slider
        const speedSlider = document.getElementById('speed-slider');
        if (speedSlider) {
            speedSlider.addEventListener('input', (e) => {
                this.speed = parseInt(e.target.value);
                const speedValue = document.getElementById('speed-value');
                if (speedValue) speedValue.textContent = this.speed;
            });
        }
        
        // Array size slider
        const arraySizeSlider = document.getElementById('array-size');
        if (arraySizeSlider) {
            arraySizeSlider.addEventListener('input', (e) => {
                const size = parseInt(e.target.value);
                const sizeValue = document.getElementById('size-value');
                if (sizeValue) sizeValue.textContent = size;
                if (!this.isRunning) {
                    this.generateRandomArray();
                }
            });
        }
        
        // Algorithm selection
        const algorithmSelect = document.getElementById('algorithm-select');
        if (algorithmSelect) {
            algorithmSelect.addEventListener('change', (e) => {
                this.currentAlgorithm = e.target.value;
                this.updateAlgorithmInfo();
                this.resetVisualization();
            });
        }
        
        // Generate random array
        const generateBtn = document.getElementById('generate-random');
        if (generateBtn) {
            generateBtn.addEventListener('click', () => {
                if (!this.isRunning) {
                    this.generateRandomArray();
                }
            });
        }
        
        // Custom array input
        const customArrayInput = document.getElementById('custom-array');
        if (customArrayInput) {
            customArrayInput.addEventListener('input', (e) => {
                if (!this.isRunning && e.target.value.trim()) {
                    this.setCustomArray(e.target.value);
                }
            });
            
            customArrayInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' && !this.isRunning && e.target.value.trim()) {
                    this.setCustomArray(e.target.value);
                }
            });
        }
        
        console.log('Event listeners initialized');
    }
    
    generateRandomArray() {
        const arraySizeSlider = document.getElementById('array-size');
        const size = arraySizeSlider ? parseInt(arraySizeSlider.value) : 30;
        
        this.array = [];
        for (let i = 0; i < size; i++) {
            this.array.push(Math.floor(Math.random() * 300) + 10);
        }
        this.originalArray = [...this.array];
        console.log('Generated array:', this.array);
        this.drawArray();
        this.resetStats();
    }
    
    setCustomArray(input) {
        try {
            const values = input.split(',').map(s => parseInt(s.trim())).filter(n => !isNaN(n));
            if (values.length > 0) {
                this.array = values;
                this.originalArray = [...this.array];
                console.log('Set custom array:', this.array);
                this.drawArray();
                this.resetStats();
            }
        } catch (e) {
            console.error('Invalid array format:', e);
        }
    }
    
    updateAlgorithmInfo() {
        const alg = this.algorithms[this.currentAlgorithm];
        const currentAlgoElement = document.getElementById('current-algorithm');
        const algoDescElement = document.getElementById('algorithm-description');
        const timeComplexityElement = document.getElementById('time-complexity');
        const spaceComplexityElement = document.getElementById('space-complexity');
        const codeDisplayElement = document.getElementById('code-display');
        
        if (currentAlgoElement) currentAlgoElement.textContent = alg.name;
        if (algoDescElement) algoDescElement.textContent = alg.description;
        if (timeComplexityElement) timeComplexityElement.textContent = alg.timeComplexity;
        if (spaceComplexityElement) spaceComplexityElement.textContent = alg.spaceComplexity;
        if (codeDisplayElement) codeDisplayElement.innerHTML = this.escapeHtml(this.codeSnippets[this.currentAlgorithm]);
        
        // Show/hide appropriate controls
        const searchControls = document.querySelector('.search-controls');
        const searchLegend = document.querySelector('.search-legend');
        const graphContainer = document.getElementById('graph-container');
        const arrayContainer = document.querySelector('.visualization-container');
        
        if (alg.type === 'searching') {
            if (searchControls) searchControls.classList.remove('hidden');
            if (searchLegend) searchLegend.classList.remove('hidden');
            if (graphContainer) graphContainer.classList.add('hidden');
            if (arrayContainer) arrayContainer.classList.remove('hidden');
        } else if (alg.type === 'graph') {
            if (searchControls) searchControls.classList.add('hidden');
            if (searchLegend) searchLegend.classList.add('hidden');
            if (graphContainer) graphContainer.classList.remove('hidden');
            if (arrayContainer) arrayContainer.classList.add('hidden');
            this.initializeGraph();
        } else {
            if (searchControls) searchControls.classList.add('hidden');
            if (searchLegend) searchLegend.classList.add('hidden');
            if (graphContainer) graphContainer.classList.add('hidden');
            if (arrayContainer) arrayContainer.classList.remove('hidden');
        }
        
        console.log('Updated algorithm info for:', alg.name);
    }
    
    escapeHtml(text) {
        return text
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }
    
    drawArray(highlightIndices = [], colors = {}) {
        if (!this.canvas || !this.ctx) {
            console.error('Canvas not available');
            return;
        }
        
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        if (this.array.length === 0) {
            console.log('Array is empty, nothing to draw');
            return;
        }
        
        const barWidth = (this.canvas.width - 40) / this.array.length;
        const maxHeight = this.canvas.height - 60; // Leave more space for text
        const maxValue = Math.max(...this.array);
        
        for (let i = 0; i < this.array.length; i++) {
            const barHeight = (this.array[i] / maxValue) * maxHeight;
            const x = 20 + i * barWidth;
            const y = this.canvas.height - barHeight - 40;
            
            // Determine color
            let color = '#32B49D'; // Default unsorted color (teal)
            if (colors[i]) {
                color = colors[i];
            } else if (highlightIndices.includes(i)) {
                color = '#FF5459'; // Comparing color (red)
            }
            
            // Draw bar
            this.ctx.fillStyle = color;
            this.ctx.fillRect(x + 1, y, barWidth - 2, barHeight);
            
            // Draw border
            this.ctx.strokeStyle = '#134252';
            this.ctx.lineWidth = 1;
            this.ctx.strokeRect(x + 1, y, barWidth - 2, barHeight);
            
            // Draw value on top of bar (only if bars are wide enough)
            if (barWidth > 20) {
                this.ctx.fillStyle = '#134252';
                this.ctx.font = '11px monospace';
                this.ctx.textAlign = 'center';
                this.ctx.fillText(this.array[i], x + barWidth / 2, y - 5);
            }
        }
        
        console.log('Drew array with', this.array.length, 'elements');
    }
    
    async startVisualization() {
        console.log('Starting visualization for:', this.currentAlgorithm);
        
        if (this.isPaused) {
            this.isPaused = false;
            this.updateButtonStates();
            return;
        }
        
        this.isRunning = true;
        this.isPaused = false;
        this.resetStats();
        this.updateButtonStates();
        
        const alg = this.algorithms[this.currentAlgorithm];
        
        try {
            if (alg.type === 'sorting') {
                await this.runSortingAlgorithm();
            } else if (alg.type === 'searching') {
                await this.runSearchingAlgorithm();
            } else if (alg.type === 'graph') {
                await this.runGraphAlgorithm();
            }
        } catch (error) {
            console.error('Algorithm execution error:', error);
        }
        
        this.isRunning = false;
        this.updateButtonStates();
        console.log('Visualization completed');
    }
    
    pauseVisualization() {
        this.isPaused = !this.isPaused;
        this.updateButtonStates();
        console.log('Paused:', this.isPaused);
    }
    
    stepVisualization() {
        // For step-by-step execution
        this.isPaused = false;
        this.step = true;
    }
    
    resetVisualization() {
        this.isRunning = false;
        this.isPaused = false;
        this.array = [...this.originalArray];
        this.resetStats();
        this.drawArray();
        this.updateButtonStates();
        
        if (this.algorithms[this.currentAlgorithm].type === 'graph') {
            this.initializeGraph();
        }
        
        console.log('Reset visualization');
    }
    
    updateButtonStates() {
        const startBtn = document.getElementById('start-btn');
        const pauseBtn = document.getElementById('pause-btn');
        const stepBtn = document.getElementById('step-btn');
        const resetBtn = document.getElementById('reset-btn');
        
        if (startBtn) {
            startBtn.disabled = this.isRunning && !this.isPaused;
            startBtn.textContent = this.isPaused ? 'Resume' : 'Start';
        }
        
        if (pauseBtn) {
            pauseBtn.disabled = !this.isRunning;
            pauseBtn.textContent = this.isPaused ? 'Resume' : 'Pause';
        }
        
        if (stepBtn) stepBtn.disabled = this.isRunning && !this.isPaused;
        if (resetBtn) resetBtn.disabled = false;
    }
    
    resetStats() {
        this.stats = { comparisons: 0, operations: 0, arrayAccess: 0 };
        this.updateStatsDisplay();
    }
    
    updateStatsDisplay() {
        const comparisonsElement = document.getElementById('comparisons');
        const operationsElement = document.getElementById('operations');
        const arrayAccessElement = document.getElementById('array-access');
        
        if (comparisonsElement) comparisonsElement.textContent = this.stats.comparisons;
        if (operationsElement) operationsElement.textContent = this.stats.operations;
        if (arrayAccessElement) arrayAccessElement.textContent = this.stats.arrayAccess;
    }
    
    async sleep(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
    
    async waitForResume() {
        while (this.isPaused && this.isRunning) {
            await this.sleep(50);
        }
    }
    
    async runSortingAlgorithm() {
        console.log('Running sorting algorithm:', this.currentAlgorithm);
        switch (this.currentAlgorithm) {
            case 'bubble':
                await this.bubbleSort();
                break;
            case 'selection':
                await this.selectionSort();
                break;
            case 'insertion':
                await this.insertionSort();
                break;
            case 'merge':
                await this.mergeSort(0, this.array.length - 1);
                break;
            case 'quick':
                await this.quickSort(0, this.array.length - 1);
                break;
        }
    }
    
    async bubbleSort() {
        const n = this.array.length;
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                await this.waitForResume();
                if (!this.isRunning) return;
                
                this.stats.comparisons++;
                this.stats.arrayAccess += 2;
                this.updateStatsDisplay();
                
                // Highlight comparison
                this.drawArray([j, j + 1]);
                await this.sleep(Math.max(50, 1100 - this.speed * 100));
                
                if (this.array[j] > this.array[j + 1]) {
                    // Swap
                    [this.array[j], this.array[j + 1]] = [this.array[j + 1], this.array[j]];
                    this.stats.operations++;
                    this.updateStatsDisplay();
                }
            }
            
            // Mark as sorted
            const colors = {};
            for (let k = n - i - 1; k < n; k++) {
                colors[k] = '#32B49D'; // Sorted color
            }
            this.drawArray([], colors);
            await this.sleep(Math.max(25, 300 - this.speed * 25));
        }
        
        // Final draw with all sorted
        const colors = {};
        for (let i = 0; i < n; i++) {
            colors[i] = '#32B49D';
        }
        this.drawArray([], colors);
    }
    
    async selectionSort() {
        const n = this.array.length;
        for (let i = 0; i < n - 1; i++) {
            let minIdx = i;
            
            // Highlight current position
            let colors = { [i]: '#E68161' }; // Current position in orange
            this.drawArray([], colors);
            await this.sleep(Math.max(50, 500 - this.speed * 40));
            
            for (let j = i + 1; j < n; j++) {
                await this.waitForResume();
                if (!this.isRunning) return;
                
                this.stats.comparisons++;
                this.stats.arrayAccess += 2;
                this.updateStatsDisplay();
                
                // Highlight comparison
                colors = { [i]: '#E68161', [minIdx]: '#FFC185', [j]: '#FF5459' };
                this.drawArray([], colors);
                await this.sleep(Math.max(50, 800 - this.speed * 70));
                
                if (this.array[j] < this.array[minIdx]) {
                    minIdx = j;
                }
            }
            
            if (minIdx !== i) {
                [this.array[minIdx], this.array[i]] = [this.array[i], this.array[minIdx]];
                this.stats.operations++;
                this.updateStatsDisplay();
            }
            
            // Mark as sorted
            colors = {};
            for (let k = 0; k <= i; k++) {
                colors[k] = '#32B49D';
            }
            this.drawArray([], colors);
            await this.sleep(Math.max(50, 400 - this.speed * 30));
        }
        
        // Mark last element as sorted
        const colors = {};
        for (let i = 0; i < n; i++) {
            colors[i] = '#32B49D';
        }
        this.drawArray([], colors);
    }
    
    async insertionSort() {
        const n = this.array.length;
        
        // Mark first element as sorted
        let colors = { 0: '#32B49D' };
        this.drawArray([], colors);
        await this.sleep(Math.max(50, 500 - this.speed * 40));
        
        for (let i = 1; i < n; i++) {
            const key = this.array[i];
            let j = i - 1;
            
            await this.waitForResume();
            if (!this.isRunning) return;
            
            // Highlight current element
            colors = {};
            for (let k = 0; k < i; k++) {
                colors[k] = '#32B49D'; // Sorted portion
            }
            colors[i] = '#E68161'; // Current element
            this.drawArray([], colors);
            await this.sleep(Math.max(50, 800 - this.speed * 70));
            
            while (j >= 0 && this.array[j] > key) {
                await this.waitForResume();
                if (!this.isRunning) return;
                
                this.stats.comparisons++;
                this.stats.arrayAccess += 2;
                this.stats.operations++;
                this.updateStatsDisplay();
                
                this.array[j + 1] = this.array[j];
                
                // Highlight shift
                colors = {};
                for (let k = 0; k <= j - 1; k++) {
                    colors[k] = '#32B49D'; // Sorted portion
                }
                colors[j] = '#FF5459'; // Element being moved
                colors[j + 1] = '#FFC185'; // Position being filled
                this.drawArray([], colors);
                await this.sleep(Math.max(50, 600 - this.speed * 50));
                
                j--;
            }
            
            this.array[j + 1] = key;
            
            // Mark sorted portion
            colors = {};
            for (let k = 0; k <= i; k++) {
                colors[k] = '#32B49D';
            }
            this.drawArray([], colors);
            await this.sleep(Math.max(25, 300 - this.speed * 25));
        }
    }
    
    async mergeSort(left, right) {
        if (left >= right) return;
        
        const mid = Math.floor((left + right) / 2);
        await this.mergeSort(left, mid);
        await this.mergeSort(mid + 1, right);
        await this.merge(left, mid, right);
    }
    
    async merge(left, mid, right) {
        const leftArr = this.array.slice(left, mid + 1);
        const rightArr = this.array.slice(mid + 1, right + 1);
        
        let i = 0, j = 0, k = left;
        
        while (i < leftArr.length && j < rightArr.length) {
            await this.waitForResume();
            if (!this.isRunning) return;
            
            this.stats.comparisons++;
            this.stats.arrayAccess += 2;
            this.updateStatsDisplay();
            
            // Highlight comparison
            const colors = {};
            for (let idx = left; idx <= right; idx++) {
                colors[idx] = '#FFC185'; // Merge range
            }
            colors[left + i] = '#FF5459'; // Left comparison
            colors[mid + 1 + j] = '#FF5459'; // Right comparison
            this.drawArray([], colors);
            await this.sleep(Math.max(50, 800 - this.speed * 70));
            
            if (leftArr[i] <= rightArr[j]) {
                this.array[k] = leftArr[i];
                i++;
            } else {
                this.array[k] = rightArr[j];
                j++;
            }
            
            this.stats.operations++;
            this.updateStatsDisplay();
            k++;
        }
        
        while (i < leftArr.length) {
            this.array[k] = leftArr[i];
            i++;
            k++;
            this.stats.operations++;
        }
        
        while (j < rightArr.length) {
            this.array[k] = rightArr[j];
            j++;
            k++;
            this.stats.operations++;
        }
        
        this.updateStatsDisplay();
        
        // Highlight merged section
        const colors = {};
        for (let idx = left; idx <= right; idx++) {
            colors[idx] = '#32B49D';
        }
        this.drawArray([], colors);
        await this.sleep(Math.max(50, 600 - this.speed * 50));
    }
    
    async quickSort(low, high) {
        if (low < high) {
            const pi = await this.partition(low, high);
            await this.quickSort(low, pi - 1);
            await this.quickSort(pi + 1, high);
        }
    }
    
    async partition(low, high) {
        const pivot = this.array[high];
        let i = low - 1;
        
        for (let j = low; j < high; j++) {
            await this.waitForResume();
            if (!this.isRunning) return i + 1;
            
            this.stats.comparisons++;
            this.stats.arrayAccess += 2;
            this.updateStatsDisplay();
            
            // Highlight comparison with pivot
            const colors = {};
            colors[high] = '#E68161'; // Pivot in orange
            colors[j] = '#FF5459'; // Current comparison
            if (i >= 0) colors[i] = '#32B49D'; // Last smaller element
            this.drawArray([], colors);
            await this.sleep(Math.max(50, 800 - this.speed * 70));
            
            if (this.array[j] < pivot) {
                i++;
                [this.array[i], this.array[j]] = [this.array[j], this.array[i]];
                this.stats.operations++;
                this.updateStatsDisplay();
            }
        }
        
        [this.array[i + 1], this.array[high]] = [this.array[high], this.array[i + 1]];
        this.stats.operations++;
        this.updateStatsDisplay();
        
        // Highlight pivot in final position
        const colors = { [i + 1]: '#32B49D' };
        this.drawArray([], colors);
        await this.sleep(Math.max(50, 600 - this.speed * 50));
        
        return i + 1;
    }
    
    async runSearchingAlgorithm() {
        const targetInput = document.getElementById('search-target');
        const target = targetInput ? parseInt(targetInput.value) : null;
        if (isNaN(target)) {
            alert('Please enter a valid search target');
            return;
        }
        
        if (this.currentAlgorithm === 'binary') {
            // Sort array first for binary search
            this.array.sort((a, b) => a - b);
            this.drawArray();
            await this.sleep(1000);
        }
        
        switch (this.currentAlgorithm) {
            case 'linear':
                await this.linearSearch(target);
                break;
            case 'binary':
                await this.binarySearch(target);
                break;
        }
    }
    
    async linearSearch(target) {
        for (let i = 0; i < this.array.length; i++) {
            await this.waitForResume();
            if (!this.isRunning) return;
            
            this.stats.comparisons++;
            this.stats.arrayAccess++;
            this.updateStatsDisplay();
            
            // Highlight current element
            this.drawArray([i]);
            await this.sleep(Math.max(50, 800 - this.speed * 70));
            
            if (this.array[i] === target) {
                // Found
                this.drawArray([], { [i]: '#32B49D' }); // Found color
                return i;
            }
        }
        
        // Not found
        this.drawArray();
        return -1;
    }
    
    async binarySearch(target) {
        let left = 0;
        let right = this.array.length - 1;
        
        while (left <= right) {
            await this.waitForResume();
            if (!this.isRunning) return;
            
            const mid = Math.floor((left + right) / 2);
            this.stats.comparisons++;
            this.stats.arrayAccess++;
            this.updateStatsDisplay();
            
            // Highlight search range
            const colors = {};
            for (let i = left; i <= right; i++) {
                colors[i] = i === mid ? '#E68161' : 'rgba(50, 180, 198, 0.3)';
            }
            this.drawArray([], colors);
            await this.sleep(Math.max(50, 1000 - this.speed * 90));
            
            if (this.array[mid] === target) {
                // Found
                this.drawArray([], { [mid]: '#32B49D' });
                return mid;
            }
            
            this.stats.comparisons++;
            if (this.array[mid] < target) {
                left = mid + 1;
            } else {
                right = mid - 1;
            }
        }
        
        // Not found
        this.drawArray();
        return -1;
    }
    
    initializeGraph() {
        // Simple graph for demonstration
        this.graph = {
            nodes: [
                { id: 0, x: 200, y: 100 },
                { id: 1, x: 100, y: 200 },
                { id: 2, x: 300, y: 200 },
                { id: 3, x: 150, y: 300 },
                { id: 4, x: 250, y: 300 },
                { id: 5, x: 400, y: 100 }
            ],
            edges: [
                [0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5], [3, 4]
            ],
            adjacency: [
                [1, 2],
                [0, 3, 4],
                [0, 4, 5],
                [1, 4],
                [1, 2, 3],
                [2]
            ]
        };
        
        this.drawGraph();
    }
    
    drawGraph(visited = new Set(), current = -1) {
        const svg = this.graphSvg;
        if (!svg) return;
        
        svg.innerHTML = '';
        
        // Draw edges
        this.graph.edges.forEach(([from, to]) => {
            const fromNode = this.graph.nodes[from];
            const toNode = this.graph.nodes[to];
            
            const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
            line.setAttribute('x1', fromNode.x);
            line.setAttribute('y1', fromNode.y);
            line.setAttribute('x2', toNode.x);
            line.setAttribute('y2', toNode.y);
            line.setAttribute('class', 'graph-edge');
            svg.appendChild(line);
        });
        
        // Draw nodes
        this.graph.nodes.forEach(node => {
            const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
            circle.setAttribute('cx', node.x);
            circle.setAttribute('cy', node.y);
            circle.setAttribute('r', 20);
            
            let className = 'graph-node';
            if (node.id === current) {
                className += ' current';
            } else if (visited.has(node.id)) {
                className += ' visited';
            } else {
                className += ' unvisited';
            }
            circle.setAttribute('class', className);
            
            svg.appendChild(circle);
            
            // Add text
            const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
            text.setAttribute('x', node.x);
            text.setAttribute('y', node.y);
            text.setAttribute('class', 'graph-text');
            text.textContent = node.id;
            svg.appendChild(text);
        });
    }
    
    async runGraphAlgorithm() {
        switch (this.currentAlgorithm) {
            case 'dfs':
                await this.depthFirstSearch(0);
                break;
            case 'bfs':
                await this.breadthFirstSearch(0);
                break;
        }
    }
    
    async depthFirstSearch(startNode) {
        const visited = new Set();
        const stack = [startNode];
        
        while (stack.length > 0) {
            await this.waitForResume();
            if (!this.isRunning) return;
            
            const current = stack.pop();
            
            if (!visited.has(current)) {
                visited.add(current);
                this.stats.operations++;
                this.updateStatsDisplay();
                
                // Highlight current node
                this.drawGraph(visited, current);
                await this.sleep(Math.max(100, 1500 - this.speed * 120));
                
                // Add neighbors to stack in reverse order for consistent traversal
                const neighbors = [...this.graph.adjacency[current]].reverse();
                for (const neighbor of neighbors) {
                    if (!visited.has(neighbor)) {
                        stack.push(neighbor);
                    }
                }
            }
        }
        
        // Final draw
        this.drawGraph(visited);
    }
    
    async breadthFirstSearch(startNode) {
        const visited = new Set();
        const queue = [startNode];
        visited.add(startNode);
        
        while (queue.length > 0) {
            await this.waitForResume();
            if (!this.isRunning) return;
            
            const current = queue.shift();
            this.stats.operations++;
            this.updateStatsDisplay();
            
            // Highlight current node
            this.drawGraph(visited, current);
            await this.sleep(Math.max(100, 1500 - this.speed * 120));
            
            // Add unvisited neighbors to queue
            for (const neighbor of this.graph.adjacency[current]) {
                if (!visited.has(neighbor)) {
                    visited.add(neighbor);
                    queue.push(neighbor);
                }
            }
        }
        
        // Final draw
        this.drawGraph(visited);
    }
}

// Initialize the visualizer when the page loads
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing visualizer...');
    new AlgorithmVisualizer();
});