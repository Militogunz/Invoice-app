#include <iostream>

using namespace std;
int main(){
	int score, income;
	cout<<"Enter your score:";
	cin>>score;
	cout<<"/n Enter family's income: ";
	cin>>income;
	if(score >= 90 && income < 50000){
		cout<<"You have an 'A' grade and are elligeable for a full scholarship";
	}else if (score >= 70 && income < 50000){
		cout<<"You have an 'B' grade and are elligeable for a full scholarship";
	}else if (score >= 60 && income < 30000){
		cout<<"You have an 'C' grade and are elligeable for a partial scholarship";
	}else if  (score >= 50){
		cout<<"You have an 'D' grade and are not elligeable for a scholarship";
	}else{
		cout<<"You have an 'F' grade and no elligeable scholarship";
		
	}
	return 0;
}
