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
        printf("{\"answer\": \"I am an AI assistant. Please ask a question.\"}");
        return 0;
    }
    int len = atoi(lenstr);
    if (len <= 0) {
        printf("{\"answer\": \"I am an AI assistant. Please ask a question.\"}");
        return 0;
    }
    char *postdata = malloc(len + 1);
    fread(postdata, 1, len, stdin);
    postdata[len] = '\0';
    
    char query[1024] = {0};
    char *token = strtok(postdata, "=");
    if (token != NULL) {
        token = strtok(NULL, "=");
        if (token) {
            urldecode(query, token);
        }
    }
    
    // Clean up query (remove quotes that might break command line)
    for(int i=0; query[i]; i++) {
        if(query[i] == '"' || query[i] == '\'') query[i] = ' ';
    }
    
    if (strlen(query) < 2) {
        printf("{\"answer\": \"Please ask a question.\"}");
        free(postdata);
        return 0;
    }

    // Greet check
    char lower[1024];
    strcpy(lower, query);
    for(int i=0; lower[i]; i++) lower[i] = tolower(lower[i]);
    if (strcmp(lower, "hi") == 0 || strcmp(lower, "hello") == 0) {
        printf("{\"answer\": \"Hello! I am ready to answer any question you have.\"}");
        free(postdata);
        return 0;
    }

    char cmd[2048];
    snprintf(cmd, sizeof(cmd), "python wiki_engine.py \"%s\"", query);
    
    FILE *fp = popen(cmd, "r");
    if (fp == NULL) {
        printf("{\"answer\": \"Failed to run AI engine.\"}");
        free(postdata);
        return 0;
    }
    
    char response[4096] = {0};
    fread(response, 1, sizeof(response)-1, fp);
    pclose(fp);
    
    // Strip trailing newline from python output
    response[strcspn(response, "\r\n")] = 0;

    printf("{\"answer\": \"%s\"}", response);
    
    free(postdata);
    return 0;
}
