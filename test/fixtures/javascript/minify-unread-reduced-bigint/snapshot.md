## tokenizes: tokens

```
([0,1] name[1,2] =>[3,5] name[6,7] +/-[8,9] num[10,12]=1n )[12,13] ([13,14] num[14,16]=1n )[16,17] ;[17,18] name[19,26] .[26,27] name[27,30] ([30,31] string[31,37|32,36]="done" )[37,38] ;[38,39] end=40
```

## parses: tree

```
Program[0,40] sourceType="module"
  body[0]: ExpressionStatement[0,18]
    expression: CallExpression[0,17]
      callee: ArrowFunctionExpression[1,12] expression
        params: Identifier[1,2] name="x"
        body: BinaryExpression[6,12] operator="+"
          left: Identifier[6,7] name="x"
          right: Literal[10,12] value=1n raw="1n"
      arguments: Literal[14,16] value=1n raw="1n"
  body[1]: ExpressionStatement[19,39]
    expression: CallExpression[19,38]
      callee: MemberExpression[19,30]
        object: Identifier[19,26] name="console"
        property: Identifier[27,30] name="log"
      arguments: Literal[31,37] value="done" raw="\"done\""
```

## prints {"mode":"beautify"}: code

```
((x) => x + 1n)(1n);
console.log("done");
```

## prints {"mode":"minify"}: code

```
(x=>x+1n)(1n);console.log("done");
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log("done");
```

## prints {"mode":"copy"}: code

```
(x => x + 1n)(1n);
console.log("done");

```
