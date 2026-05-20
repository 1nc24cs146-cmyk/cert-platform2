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
    
    FILE *f = fopen("../users.txt", "r");
    if (!f) {
        printf("{\"status\": \"error\", \"message\": \"No users registered\"}");
        return 0;
    }
    
    char line[512];
    int valid = 0;
    char db_name[256] = "Student";
    while (fgets(line, sizeof(line), f)) {
        line[strcspn(line, "\r\n")] = 0; // remove newline
        char *d_email = strtok(line, ",");
        char *d_pass = strtok(NULL, ",");
        char *d_name = strtok(NULL, ",");
        if (d_email && d_pass && strcmp(d_email, email) == 0 && strcmp(d_pass, password) == 0) {
            valid = 1;
            if(d_name) strcpy(db_name, d_name);
            break;
        }
    }
    
    if (valid) {
        printf("{\"status\": \"success\", \"message\": \"Login successful\", \"name\": \"%s\", \"email\": \"%s\"}", db_name, email);
    } else {
        printf("{\"status\": \"error\", \"message\": \"Invalid credentials\"}");
    }
    
    fclose(f);
    free(postdata);
    return 0;
}
