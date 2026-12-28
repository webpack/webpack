var a=1;/*! kept first */ +(0,delete(a=2));/*! kept second */ ~(0,delete(a+=3));console.log(a);
