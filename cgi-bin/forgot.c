#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <time.h>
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

    char email[256] = {0};
    char *token = strtok(postdata, "&");
    while (token != NULL) {
        if (strncmp(token, "email=", 6) == 0) urldecode(email, token + 6);
        token = strtok(NULL, "&");
    }

    FILE *f = fopen("../users.txt", "r");
    int exists = 0;
    if (f) {
        char line[512];
        while (fgets(line, sizeof(line), f)) {
            char *db_email = strtok(line, ",");
            if (db_email && strcmp(db_email, email) == 0) {
                exists = 1; break;
            }
        }
        fclose(f);
    }

    if (!exists) {
        printf("{\"status\": \"error\", \"message\": \"Email not registered.\"}");
    } else {
        srand(time(NULL));
        int otp = 100000 + rand() % 900000;
        
        FILE *otp_f = fopen("../otp_db.txt", "a");
        if (otp_f) {
            fprintf(otp_f, "%s,%d\n", email, otp);
            fclose(otp_f);
        }
        // Sending OTP back for simulation
        printf("{\"status\": \"success\", \"message\": \"OTP sent successfully!\", \"mock_otp\": \"%d\"}", otp);
    }
    
    free(postdata);
    return 0;
}
