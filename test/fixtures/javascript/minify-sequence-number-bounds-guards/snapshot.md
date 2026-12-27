## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,18] .[18,19] name[19,28] )[28,29] ;[29,30] name[31,38] .[38,39] name[39,42] ([42,43] name[43,49] .[49,50] name[50,59] )[59,60] ;[60,61] name[62,69] .[69,70] name[70,73] ([73,74] string[74,81|75,80]="after" )[81,82] ;[82,83] end=84
```

## parses: tree

```
Program[0,84] sourceType="module"
  body[0]: ExpressionStatement[0,30]
    expression: CallExpression[0,29]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: MemberExpression[12,28]
        object: Identifier[12,18] name="Number"
        property: Identifier[19,28] name="MAX_VALUE"
  body[1]: ExpressionStatement[31,61]
    expression: CallExpression[31,60]
      callee: MemberExpression[31,42]
        object: Identifier[31,38] name="console"
        property: Identifier[39,42] name="log"
      arguments: MemberExpression[43,59]
        object: Identifier[43,49] name="Number"
        property: Identifier[50,59] name="MIN_VALUE"
  body[2]: ExpressionStatement[62,83]
    expression: CallExpression[62,82]
      callee: MemberExpression[62,73]
        object: Identifier[62,69] name="console"
        property: Identifier[70,73] name="log"
      arguments: Literal[74,81] value="after" raw="\"after\""
```

## prints {"mode":"beautify"}: code

```
console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);
console.log("after");
```

## prints {"mode":"minify"}: code

```
console.log(Number.MAX_VALUE);console.log(Number.MIN_VALUE);console.log("after");
```

## prints {"mode":"minify","sourceType":"module","compress":{},"mangle":true}: code

```
console.log(Number.MAX_VALUE),console.log(Number.MIN_VALUE),console.log("after");
```

## prints {"mode":"copy"}: code

```
console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);
console.log("after");

```
