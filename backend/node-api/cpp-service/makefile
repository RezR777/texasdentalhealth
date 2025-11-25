CXX=g++
CXXFLAGS=-std=c++17 -O2
TARGET=metrics_service

all: $(TARGET)

$(TARGET): server.cpp
	$(CXX) $(CXXFLAGS) -o $(TARGET) server.cpp

clean:
	rm -f $(TARGET)
