#include <stdio.h>

void game(){
    int high=100;
    int low=1;

    int a;

    int count=0;
    int flag=0;
    int q;


    while(flag==0){

        if(high<=low){
            break;
        }

        a=(high+low)/2;
        count++;
        printf("Is it %d\n", a);
        scanf("%d", &flag);

        if(flag==0){
            printf("Less (1) or More (2)?\n");
            scanf("%d", &q);
            if(q==1){
                high=a;
            }
            else if(q==2){
                low=a;
            }
        }
        else{
            printf("Yay %d, guessed in %d guesses!!\n", a, ++count);
        }
    }
}

int main(){

    game();

    return 0;
}
