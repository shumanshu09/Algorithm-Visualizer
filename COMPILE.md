# Algorithm Visualizer - Compilation Instructions

## Quick Start (Recommended)

### Method 1: Using Makefile (Easy)
```bash
# Compile and run console version
make run

# Or just compile
make console
./algorithm_visualizer
```

### Method 2: Direct Compilation
```bash
# Basic compilation
g++ -std=c++17 -O2 -o algorithm_visualizer algorithm_visualizer.cpp

# Run the program
./algorithm_visualizer
```

## Advanced Compilation Options

### Debug Version
```bash
# With debugging symbols
make debug
./algorithm_visualizer_debug
```

### Release Version (Maximum Performance)
```bash
# Optimized for performance
make release
./algorithm_visualizer_release
```

### GUI Versions (Optional)

#### SFML GUI Version
```bash
# Install SFML first
# Ubuntu/Debian:
sudo apt install libsfml-dev

# macOS:
brew install sfml

# Compile
make sfml
./algorithm_visualizer_sfml
```

#### SDL2 GUI Version
```bash
# Install SDL2 first
# Ubuntu/Debian:
sudo apt install libsdl2-dev libsdl2-ttf-dev

# macOS:
brew install sdl2 sdl2_ttf

# Compile
make sdl
./algorithm_visualizer_sdl
```

## Platform-Specific Instructions

### Windows (MinGW/MSYS2)
```bash
# Install build tools
pacman -S mingw-w64-x86_64-gcc mingw-w64-x86_64-make

# Compile
g++ -std=c++17 -O2 -o algorithm_visualizer.exe algorithm_visualizer.cpp
```

### Windows (Visual Studio)
```bash
# Open Visual Studio Developer Command Prompt
cl /EHsc /std:c++17 algorithm_visualizer.cpp
```

### Linux (Any Distribution)
```bash
# Install build essentials
# Ubuntu/Debian:
sudo apt install build-essential

# Fedora/RHEL:
sudo dnf install gcc-c++ make

# Arch:
sudo pacman -S base-devel

# Compile
make console
```

### macOS
```bash
# Install Xcode Command Line Tools
xcode-select --install

# Or use Homebrew
brew install gcc

# Compile
make console
```

## Compiler Requirements

- **C++ Standard**: C++17 or later
- **Minimum GCC**: 7.0+
- **Minimum Clang**: 5.0+
- **Minimum MSVC**: Visual Studio 2017+

## Build Targets

| Target | Description |
|--------|-------------|
| `make console` | Standard console version (recommended) |
| `make debug` | Debug version with symbols |
| `make release` | Optimized release version |
| `make sfml` | GUI version with SFML |
| `make sdl` | GUI version with SDL2 |
| `make clean` | Clean build artifacts |
| `make run` | Build and run console version |
| `make test` | Run with sample data |

## Troubleshooting

### Common Issues

1. **"Command not found" error**
   ```bash
   # Make sure g++ is installed
   g++ --version

   # If not installed, install build tools
   # See platform-specific instructions above
   ```

2. **"C++17 not supported" error**
   ```bash
   # Update your compiler or use C++14
   g++ -std=c++14 -O2 -o algorithm_visualizer algorithm_visualizer.cpp
   ```

3. **SFML/SDL not found**
   ```bash
   # Install development libraries
   # See GUI compilation instructions above
   ```

4. **Permission denied**
   ```bash
   # Make executable
   chmod +x algorithm_visualizer
   ./algorithm_visualizer
   ```

## Performance Notes

- **Release build** (`make release`) provides ~2-3x performance improvement
- **Debug build** (`make debug`) includes debugging symbols but runs slower
- **Console version** is lightweight and runs on any system
- **GUI versions** provide better visualization but require additional libraries

## Verification

After compilation, verify your build:

```bash
# Check if executable exists
ls -la algorithm_visualizer*

# Run basic test
./algorithm_visualizer

# Check version info
./algorithm_visualizer --version  # (if implemented)
```

Your algorithm visualizer should now be ready to use!
