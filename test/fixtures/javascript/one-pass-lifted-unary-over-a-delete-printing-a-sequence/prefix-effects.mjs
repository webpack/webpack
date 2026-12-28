var a=1,seen=0;+(seen++,delete(a=2));~(seen++,delete(a+=3));console.log(a,seen);
