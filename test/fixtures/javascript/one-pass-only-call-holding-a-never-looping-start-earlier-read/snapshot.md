## tokenizes: tokens

```
([0,1] function[1,9] ([10,11] )[11,12] {[13,14] name[16,23] .[23,24] name[24,27] ([27,28] string[28,36|29,35]="before" ,[36,37] name[38,43] )[43,44] ;[44,45] for[47,50] ([51,52] var[52,55] name[56,61] =[62,63] num[64,65] ;[65,66] num[67,68] ;[68,69] )[69,70] ;[70,71] name[73,80] .[80,81] name[81,84] ([84,85] string[85,92|86,91]="after" ,[92,93] name[94,99] )[99,100] ;[100,101] }[102,103] )[103,104] ([104,105] )[105,106] ;[106,107] end=108
```

## parses: tree

```
Program[0,108] sourceType="module"
  body: ExpressionStatement[0,107]
    expression: CallExpression[0,106]
      callee: FunctionExpression[1,103]
        body: BlockStatement[13,103]
          body[0]: ExpressionStatement[16,45]
            expression: CallExpression[16,44]
              callee: MemberExpression[16,27]
                object: Identifier[16,23] name="console"
                property: Identifier[24,27] name="log"
              arguments[0]: Literal[28,36] value="before" raw="\"before\""
              arguments[1]: Identifier[38,43] name="value"
          body[1]: ForStatement[47,71]
            init: VariableDeclaration[52,65] kind="var"
              declarations: VariableDeclarator[56,65]
                id: Identifier[56,61] name="value"
                init: Literal[64,65] value=5 raw="5"
            test: Literal[67,68] value=0 raw="0"
            body: EmptyStatement[70,71]
          body[2]: ExpressionStatement[73,101]
            expression: CallExpression[73,100]
              callee: MemberExpression[73,84]
                object: Identifier[73,80] name="console"
                property: Identifier[81,84] name="log"
              arguments[0]: Literal[85,92] value="after" raw="\"after\""
              arguments[1]: Identifier[94,99] name="value"
```

## prints {"mode":"beautify"}: code

```
(
  function () {
    console.log("before", value);
    for (var value = 5; 0;) ;
    console.log("after", value);
  }
)();
```

## prints {"mode":"minify"}: code

```
(function(){console.log("before",value);for(var value=5;0;);console.log("after",value)})();
```

## prints {"mode":"minify","sourceType":"script","mangle":false,"compress":{}}: code

```
!function(){console.log("before",value);var value=5;console.log("after",value)}();
```

## prints {"mode":"minify","sourceType":"script","mangle":true,"compress":{}}: code

```
!function(){console.log("before",o);var o=5;console.log("after",o)}();
```

## prints {"mode":"minify","sourceType":"module","mangle":false,"compress":{}}: code

```
console.log("before",value);var value=5;console.log("after",value);
```

## prints {"mode":"minify","sourceType":"module","mangle":true,"compress":{}}: code

```
console.log("before",o);var o=5;console.log("after",o);
```

## prints {"mode":"copy"}: code

```
(function () {
	console.log("before", value);
	for (var value = 5; 0;);
	console.log("after", value);
})();

```
