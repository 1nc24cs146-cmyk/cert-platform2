#include <stdio.h>
#include <stdlib.h>
#include <string.h>

void escape_json(char *dst, const char *src) {
    while (*src) {
        if (*src == '"') { *dst++ = '\\'; *dst++ = '"'; }
        else if (*src == '\\') { *dst++ = '\\'; *dst++ = '\\'; }
        else { *dst++ = *src; }
        src++;
    }
    *dst = '\0';
}

int main(void) {
    printf("Content-Type: application/json\n\n");

    FILE *f = fopen("../feedback_db.txt", "r");
    if (!f) {
        printf("{\"status\": \"success\", \"feedbacks\": []}");
        return 0;
    }

    printf("{\"status\": \"success\", \"feedbacks\": [");
    
    char line[4096];
    int count = 0;
    while (fgets(line, sizeof(line), f)) {
        line[strcspn(line, "\r\n")] = 0;
        char *name = strtok(line, "|");
        char *email = strtok(NULL, "|");
        char *msg = strtok(NULL, "|");
        
        if (name && email && msg) {
            char safe_msg[4096] = {0};
            escape_json(safe_msg, msg);
            
            if (count > 0) printf(",");
            printf("{\"name\": \"%s\", \"email\": \"%s\", \"message\": \"%s\"}", name, email, safe_msg);
            count++;
        }
    }
    printf("]}");
    
    fclose(f);
    return 0;
}
