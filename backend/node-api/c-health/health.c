#include <stdio.h>
#include <time.h>

int main(void)
{
    printf("Content-Type: application/json\r\n\r\n");
    printf("{\"clinic\":\"TexasDentalHealth\",\"status\":\"ok\",\"time\":%lld}\n", (long long)time(NULL));
    return 0;
}
