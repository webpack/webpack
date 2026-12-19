## tokenizes: tokens

```
([0,1] num[1,5] )[5,6] .[6,7] name[7,14] ([14,15] +/-[15,16] num[16,17] )[17,18] ;[18,19] name[19,26] .[26,27] name[27,30] ([30,31] string[31,49|32,48]="kept-pure-option" )[49,50] ;[50,51] end=52
```

## parses: tree

```
Program[0,52] sourceType="module"
  body[0]: ExpressionStatement[0,19]
    expression: CallExpression[0,18]
      callee: MemberExpression[0,14]
        object: Literal[1,5] value=1.23 raw="1.23"
        property: Identifier[7,14] name="toFixed"
      arguments: UnaryExpression[15,17] prefix operator="-"
        argument: Literal[16,17] value=1 raw="1"
  body[1]: ExpressionStatement[19,51]
    expression: CallExpression[19,50]
      callee: MemberExpression[19,30]
        object: Identifier[19,26] name="console"
        property: Identifier[27,30] name="log"
      arguments: Literal[31,49] value="kept-pure-option" raw="\"kept-pure-option\""
```

## prints {"mode":"beautify"}: code

```
1.23.toFixed(-1);
console.log("kept-pure-option");
```

## prints {"mode":"minify"}: code

```
1.23.toFixed(-1);console.log("kept-pure-option");
```

## prints {"mode":"minify","compress":{"pure_funcs":["unrelated"]},"mangle":false}: code

```
1.23.toFixed(-1),console.log("kept-pure-option");
```

## prints {"mode":"copy"}: code

```
(1.23).toFixed(-1);console.log("kept-pure-option");

```
