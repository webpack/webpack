## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] for[16,19] ([20,21] var[21,24] name[25,30] =[31,32] num[33,34] ;[34,35] num[36,37] ;[37,38] )[39,40] ;[40,41] name[43,50] .[50,51] name[51,54] ([54,55] name[55,60] )[60,61] ;[61,62] }[63,64] )[64,65] ([65,66] )[66,67] ;[67,68] end=69
```

## parses: tree

```
Program[0,69] sourceType="module"
  body: ExpressionStatement[0,68]
    expression: CallExpression[0,67]
      callee: FunctionExpression[1,64]
        body: BlockStatement[13,64]
          body[0]: ForStatement[16,41]
            init: VariableDeclaration[21,34] kind="var"
              declarations: VariableDeclarator[25,34]
                id: Identifier[25,30] name="start"
                init: Literal[33,34] value=5 raw="5"
            test: Literal[36,37] value=0 raw="0"
            body: EmptyStatement[40,41]
          body[1]: ExpressionStatement[43,62]
            expression: CallExpression[43,61]
              callee: MemberExpression[43,54]
                object: Identifier[43,50] name="console"
                property: Identifier[51,54] name="log"
              arguments: Identifier[55,60] name="start"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    for (var start = 5; 0;) ;
    console.log(start);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){for(var start=5;0;);console.log(start)})();
```

## prints {"mode":"minify","compress":{},"mangle":true}: code

```
!function(){console.log(5)}();
```

## prints {"mode":"copy"}: code

```
(function () {
	for (var start = 5; 0; );
	console.log(start);
})();

```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"sourceType":"script","map":true}: code

```
!function(){console.log(5)}();
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"sourceType":"script","map":true}: map

```
1:0 ! <- 1:0
1:1 function(){ <- 1:1
1:12 console.log( <- 3:1 console
1:24 5)}(); <- 2:18
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"sourceType":"script","map":true}: code

```
!function(){console.log(5)}();
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"sourceType":"script","map":true}: map

```
1:0 ! <- 1:0
1:1 function(){ <- 1:1
1:12 console.log( <- 3:1 console
1:24 5)}(); <- 2:18
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"sourceType":"script","map":true}: code

```
!function(){console.log(5)}();
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"sourceType":"script","map":true}: map

```
1:0 ! <- 1:0
1:1 function(){ <- 1:1
1:12 console.log( <- 3:1 console
1:24 5)}(); <- 2:18
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"script","map":true}: code

```
!function(){console.log(5)}();
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"script","map":true}: map

```
1:0 ! <- 1:0
1:1 function(){ <- 1:1
1:12 console.log( <- 3:1 console
1:24 5)}(); <- 2:18
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"sourceType":"module"}: code

```
console.log(5);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"sourceType":"module","map":true}: code

```
console.log(5);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":false,"sourceType":"module","map":true}: map

```
1:0 console.log( <- 3:1 console
1:12 5); <- 2:18
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"sourceType":"module","map":true}: code

```
console.log(5);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":false,"sourceType":"module","map":true}: map

```
1:0 console.log( <- 3:1 console
1:12 5); <- 2:18
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"sourceType":"module","map":true}: code

```
console.log(5);
```

## prints {"mode":"minify","compress":{},"mangle":false,"module":true,"sourceType":"module","map":true}: map

```
1:0 console.log( <- 3:1 console
1:12 5); <- 2:18
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","map":true}: code

```
console.log(5);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true,"sourceType":"module","map":true}: map

```
1:0 console.log( <- 3:1 console
1:12 5); <- 2:18
```

## prints {"mode":"minify","compress":{"evaluate":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
!function(){var start=5;console.log(start)}();
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false,"module":false,"sourceType":"script"}: code

```
!function(){for(var start=5;0;);console.log(start)}();
```

## prints {"mode":"minify","compress":{"evaluate":false},"mangle":true,"module":false,"sourceType":"script"}: code

```
!function(){var o=5;console.log(o)}();
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":true,"module":false,"sourceType":"script"}: code

```
!function(){for(var o=5;0;);console.log(o)}();
```

## prints {"mode":"minify","compress":{"evaluate":false},"mangle":false,"module":true,"sourceType":"module"}: code

```
var start=5;console.log(start);
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":false,"module":true,"sourceType":"module"}: code

```
for(var start=5;0;);console.log(start);
```

## prints {"mode":"minify","compress":{"evaluate":false},"mangle":true,"module":true,"sourceType":"module"}: code

```
var o=5;console.log(o);
```

## prints {"mode":"minify","compress":{"dead_code":false},"mangle":true,"module":true,"sourceType":"module"}: code

```
for(var o=5;0;);console.log(o);
```
