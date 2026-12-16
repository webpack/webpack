
        function f(x) {
          return x ? true : void 0;
          return y;
        }

console.log([undefined,null,0,false,"",1,{},"yes"].map(f).map(String).join("|"));
