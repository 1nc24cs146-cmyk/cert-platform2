#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

void urldecode(char *dst, const char *src) {
    char a, b;
    while (*src) {
        if ((*src == '%') && ((a = src[1]) && (b = src[2])) && (isxdigit(a) && isxdigit(b))) {
            if (a >= 'a') a -= 'a'-'A'; if (a >= 'A') a -= ('A' - 10); else a -= '0';
            if (b >= 'a') b -= 'a'-'A'; if (b >= 'A') b -= ('A' - 10); else b -= '0';
            *dst++ = 16*a+b; src+=3;
        } else if (*src == '+') { *dst++ = ' '; src++; } else { *dst++ = *src++; }
    }
    *dst++ = '\0';
}

int main(void) {
    char *lenstr = getenv("CONTENT_LENGTH");
    printf("Content-Type: application/json\n\n");

    if (!lenstr) { printf("{\"status\": \"error\", \"message\": \"No content\"}"); return 0; }
    int len = atoi(lenstr);
    char *postdata = malloc(len + 1);
    fread(postdata, 1, len, stdin);
    postdata[len] = '\0';

    char name[256] = {0}, email[256] = {0}, message[2048] = {0};
    char *token = strtok(postdata, "&");
    while (token != NULL) {
        if (strncmp(token, "name=", 5) == 0) urldecode(name, token + 5);
        else if (strncmp(token, "email=", 6) == 0) urldecode(email, token + 6);
        else if (strncmp(token, "message=", 8) == 0) urldecode(message, token + 8);
        token = strtok(NULL, "&");
    }

    // Clean up message newlines so it fits on one line in the DB file, or use a better delimiter.
    for(int i=0; message[i]; i++) {
        if(message[i] == '\r' || message[i] == '\n') message[i] = ' ';
    }

    FILE *f = fopen("../feedback_db.txt", "a");
    if (f) {
        fprintf(f, "%s|%s|%s\n", name, email, message);
        fclose(f);
        printf("{\"status\": \"success\", \"message\": \"Feedback submitted successfully!\"}");
    } else {
        printf("{\"status\": \"error\", \"message\": \"Database error.\"}");
    }

    free(postdata);
    return 0;
}
