#include <stdio.h>
#include <stdlib.h>
#include <string.h>

int main(void) {
    printf("Content-Type: application/json\n\n");

    FILE *f = fopen("../users.txt", "r");
    if (!f) {
        printf("{\"status\": \"success\", \"users\": []}");
        return 0;
    }

    printf("{\"status\": \"success\", \"users\": [");
    
    char line[512];
    int count = 0;
    while (fgets(line, sizeof(line), f)) {
        line[strcspn(line, "\r\n")] = 0;
        char *email = strtok(line, ",");
        char *pass = strtok(NULL, ",");
        char *name = strtok(NULL, ",");
        
        if (email && pass) {
            if (count > 0) printf(",");
            if (name) {
                printf("{\"email\": \"%s\", \"name\": \"%s\"}", email, name);
            } else {
                printf("{\"email\": \"%s\", \"name\": \"Unknown\"}", email);
            }
            count++;
        }
    }
    printf("]}");
    
    fclose(f);
    return 0;
}
