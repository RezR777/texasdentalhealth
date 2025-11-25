#include <winsock2.h>
#include <ws2tcpip.h>
#include <iostream>
#include <string>

#pragma comment(lib, "Ws2_32.lib")

// -------------------------------
// Helper: send HTTP response
// -------------------------------
void send_response(SOCKET client, const std::string &body, const std::string &type = "application/json")
{
    std::string header =
        "HTTP/1.1 200 OK\r\n"
        "Content-Type: " +
        type + "\r\n"
               "Content-Length: " +
        std::to_string(body.size()) + "\r\n"
                                      "Connection: close\r\n"
                                      "\r\n";

    std::string response = header + body;
    send(client, response.c_str(), response.size(), 0);
}

// -------------------------------
// Main
// -------------------------------
int main()
{
    WSADATA wsaData;

    // Start Winsock
    if (WSAStartup(MAKEWORD(2, 2), &wsaData) != 0)
    {
        std::cerr << "Failed to start Winsock\n";
        return 1;
    }

    // Create socket
    SOCKET server_socket = socket(AF_INET, SOCK_STREAM, IPPROTO_TCP);
    if (server_socket == INVALID_SOCKET)
    {
        std::cerr << "Socket creation failed\n";
        WSACleanup();
        return 1;
    }

    // Bind to port 8081
    sockaddr_in server_addr{};
    server_addr.sin_family = AF_INET;
    server_addr.sin_port = htons(8081);
    server_addr.sin_addr.s_addr = INADDR_ANY;

    if (bind(server_socket, (sockaddr *)&server_addr, sizeof(server_addr)) == SOCKET_ERROR)
    {
        std::cerr << "Bind failed\n";
        closesocket(server_socket);
        WSACleanup();
        return 1;
    }

    // Start listening
    if (listen(server_socket, SOMAXCONN) == SOCKET_ERROR)
    {
        std::cerr << "Listen failed\n";
        closesocket(server_socket);
        WSACleanup();
        return 1;
    }

    std::cout << "TexasDentalHealth C++ metrics server running on http://0.0.0.0:8081\n";

    // Accept + handle requests
    while (true)
    {
        SOCKET client = accept(server_socket, nullptr, nullptr);
        if (client == INVALID_SOCKET)
            continue;

        char buffer[4096];
        int bytes = recv(client, buffer, sizeof(buffer) - 1, 0);
        if (bytes > 0)
        {
            buffer[bytes] = '\0';
            std::string request(buffer);

            // Route: /health
            if (request.find("GET /health ") == 0)
            {
                send_response(client, "{\"status\":\"ok\"}");
            }
            // Route: /metrics
            else if (request.find("GET /metrics ") == 0)
            {
                std::string metrics = R"({
                  "clinic":"TexasDentalHealth",
                  "uptime_seconds":7200,
                  "todays_appointments":24,
                  "available_slots":6,
                  "open_incidents":0
                })";
                send_response(client, metrics);
            }
            // Otherwise 404
            else
            {
                send_response(client, "{\"error\":\"Not Found\"}");
            }
        }

        closesocket(client);
    }

    closesocket(server_socket);
    WSACleanup();
    return 0;
}
