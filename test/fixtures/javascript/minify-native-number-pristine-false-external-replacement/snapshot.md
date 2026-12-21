## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] num[13,17] )[17,18] .[18,19] name[19,26] ([26,27] +/-[27,28] num[28,29] )[29,30] )[30,31] ;[31,32] name[32,39] .[39,40] name[40,43] ([43,44] string[44,58|45,57]="after-native" )[58,59] ;[59,60] end=61
```

## parses: tree

```
Program[0,61] sourceType="module"
  body[0]: ExpressionStatement[0,32]
    expression: CallExpression[0,31]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,30]
        callee: MemberExpression[12,26]
          object: Literal[13,17] value=1.23 raw="1.23"
          property: Identifier[19,26] name="toFixed"
        arguments: UnaryExpression[27,29] prefix operator="-"
          argument: Literal[28,29] value=1 raw="1"
  body[1]: ExpressionStatement[32,60]
    expression: CallExpression[32,59]
      callee: MemberExpression[32,43]
        object: Identifier[32,39] name="console"
        property: Identifier[40,43] name="log"
      arguments: Literal[44,58] value="after-native" raw="\"after-native\""
```

## prints {"mode":"beautify"}: code

```
console.log(1.23.toFixed(-1));
console.log("after-native");
```

## prints {"mode":"minify"}: code

```
console.log(1.23.toFixed(-1));console.log("after-native");
```

## prints {"mode":"minify","compress":{"pristineGlobals":false},"mangle":false}: code

```
console.log(1.23.toFixed(-1)),console.log("after-native");
```

## prints {"mode":"copy"}: code

```
console.log((1.23).toFixed(-1));console.log("after-native");

```
