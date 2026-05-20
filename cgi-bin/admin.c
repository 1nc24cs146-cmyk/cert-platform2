#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <ctype.h>

void urldecode(char *dst, const char *src) {
    char a, b;
    while (*src) {
        if ((*src == '%') &&
            ((a = src[1]) && (b = src[2])) &&
            (isxdigit(a) && isxdigit(b))) {
            if (a >= 'a') a -= 'a'-'A';
            if (a >= 'A') a -= ('A' - 10);
            else a -= '0';
            if (b >= 'a') b -= 'a'-'A';
            if (b >= 'A') b -= ('A' - 10);
            else b -= '0';
            *dst++ = 16*a+b;
            src+=3;
        } else if (*src == '+') {
            *dst++ = ' ';
            src++;
        } else {
            *dst++ = *src++;
        }
    }
    *dst++ = '\0';
}

int main(void) {
    char *lenstr = getenv("CONTENT_LENGTH");
    printf("Content-Type: application/json\n\n");

    if (lenstr == NULL) {
        printf("{\"status\": \"error\", \"message\": \"No content\"}");
        return 0;
    }
    int len = atoi(lenstr);
    if (len <= 0) {
        printf("{\"status\": \"error\", \"message\": \"Invalid content length\"}");
        return 0;
    }
    char *postdata = malloc(len + 1);
    fread(postdata, 1, len, stdin);
    postdata[len] = '\0';
    
    char email[256] = {0};
    char password[256] = {0};
    
    char *token = strtok(postdata, "&");
    while (token != NULL) {
        if (strncmp(token, "email=", 6) == 0) {
            urldecode(email, token + 6);
        } else if (strncmp(token, "password=", 9) == 0) {
            urldecode(password, token + 9);
        }
        token = strtok(NULL, "&");
    }
    
    // Hardcoded admin for simplicity, but could also read from admins.txt
    if (strcmp(email, "admin@123.com") == 0 && strcmp(password, "admin@123") == 0) {
        printf("{\"status\": \"success\", \"message\": \"Admin Login successful\"}");
    } else {
        printf("{\"status\": \"error\", \"message\": \"Invalid admin credentials\"}");
    }
    
    free(postdata);
    return 0;
}
