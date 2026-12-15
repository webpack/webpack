## tokenizes: tokens

```
length 922, sha256 bc3f998a2828407d
([0,1] function[1,9] ([10,11] name[11,17] )[17,18] {[19,20] var[24,27] name[28,34] ,[34,35] name[35,41] ,[41,42] name[42,48] ,[48,49] name[49,55] ;[55,56] name[60,66] ([66,67] function[67,75] ([76,77]
…
] }[217,218] )[218,219] ([219,220] function[220,228] ([229,230] name[230,233] )[233,234] {[235,236] name[237,240] ([240,241] num[241,242] )[242,243] ;[243,244] }[245,246] )[246,247] ;[247,248] end=248
```

## parses: tree

```
length 3397, sha256 736cba64db80ffd5
Program[0,248] sourceType="module"
  body: ExpressionStatement[0,248]
    expression: CallExpression[0,247]
      callee: FunctionExpression[1,218]
        params: Identifier[11,17] name="update"
    
…
       body: ExpressionStatement[237,244]
            expression: CallExpression[237,243]
              callee: Identifier[237,240] name="set"
              arguments: Literal[241,242] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
(
  function(update) {
    var value0, value1, value2, value3;
    update(
      function(value) {
        value0 = value + 0;
        value1 = value + 1;
        value2 = value + 2;
        value3 = value + 3;
      }
    );
    console.log(value0, value1, value2, value3);
  }
)(
  function(set) {
    set(1);
  }
);
```

## prints {"mode":"minify"}: code

```
(function(update){var value0,value1,value2,value3;update(function(value){value0=value+0;value1=value+1;value2=value+2;value3=value+3});console.log(value0,value1,value2,value3)})(function(set){set(1)});
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
(function(){var u,a,l,v;u=1,a=2,l=3,v=4,console.log(u,a,l,v)})();
```

## prints {"mode":"copy"}: code

```
(function (update) {
			var value0,value1,value2,value3;
			update(function (value) { value0 = value + 0;
value1 = value + 1;
value2 = value + 2;
value3 = value + 3; });
			console.log(value0,value1,value2,value3);
		})(function (set) { set(1); });
```
