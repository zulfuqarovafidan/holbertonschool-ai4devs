#include <stdio.h>

int main(void){
    int numbers[] = {5,10,15};
    int count = 3;
    int total = 0;

    for(int i =0; i<count; i++){
        total += numbers[i];
    }

    int avarage = total/count;

    printf("Total: %d\n", total);
    printf("Avarage: %d\n", avarage);

    return 0;
}