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

    char email[256] = {0}, otp[256] = {0}, newpass[256] = {0};
    char *token = strtok(postdata, "&");
    while (token != NULL) {
        if (strncmp(token, "email=", 6) == 0) urldecode(email, token + 6);
        else if (strncmp(token, "otp=", 4) == 0) urldecode(otp, token + 4);
        else if (strncmp(token, "password=", 9) == 0) urldecode(newpass, token + 9);
        token = strtok(NULL, "&");
    }

    // Verify OTP
    FILE *otp_f = fopen("../otp_db.txt", "r");
    int otp_valid = 0;
    if (otp_f) {
        char line[512];
        while (fgets(line, sizeof(line), otp_f)) {
            line[strcspn(line, "\r\n")] = 0;
            char *db_em = strtok(line, ",");
            char *db_otp = strtok(NULL, ",");
            if (db_em && db_otp && strcmp(db_em, email) == 0 && strcmp(db_otp, otp) == 0) {
                otp_valid = 1;
            }
        }
        fclose(otp_f);
    }

    if (!otp_valid) {
        printf("{\"status\": \"error\", \"message\": \"Invalid or expired OTP.\"}");
        free(postdata);
        return 0;
    }

    // Update password in users.txt
    FILE *f = fopen("../users.txt", "r");
    FILE *temp = fopen("../users_temp.txt", "w");
    if (f && temp) {
        char line[512];
        while (fgets(line, sizeof(line), f)) {
            char copy[512];
            strcpy(copy, line);
            copy[strcspn(copy, "\r\n")] = 0;
            
            char *db_email = strtok(copy, ",");
            char *db_pass = strtok(NULL, ",");
            char *db_name = strtok(NULL, ",");
            
            if (db_email && strcmp(db_email, email) == 0) {
                // Update line
                if (db_name) {
                    fprintf(temp, "%s,%s,%s\n", email, newpass, db_name);
                } else {
                    fprintf(temp, "%s,%s\n", email, newpass);
                }
            } else {
                fprintf(temp, "%s", line); // Keep original
            }
        }
        fclose(f);
        fclose(temp);
        remove("../users.txt");
        rename("../users_temp.txt", "../users.txt");
        printf("{\"status\": \"success\", \"message\": \"Password reset successfully! You can now login.\"}");
    } else {
        if(f) fclose(f);
        if(temp) fclose(temp);
        printf("{\"status\": \"error\", \"message\": \"Database error.\"}");
    }

    free(postdata);
    return 0;
}
