## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,18] .[18,19] name[19,28] )[28,29] ;[29,30] name[31,38] .[38,39] name[39,42] ([42,43] name[43,49] .[49,50] name[50,59] )[59,60] ;[60,61] name[62,69] .[69,70] name[70,73] ([73,74] name[74,80] .[80,81] name[81,84] )[84,85] ;[85,86] name[87,94] .[94,95] name[95,98] ([98,99] name[99,105] .[105,106] name[106,123] )[123,124] ;[124,125] name[126,133] .[133,134] name[134,137] ([137,138] name[138,144] .[144,145] name[145,162] )[162,163] ;[163,164] end=165
```

## parses: tree

```
Program[0,165] sourceType="module"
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
  body[2]: ExpressionStatement[62,86]
    expression: CallExpression[62,85]
      callee: MemberExpression[62,73]
        object: Identifier[62,69] name="console"
        property: Identifier[70,73] name="log"
      arguments: MemberExpression[74,84]
        object: Identifier[74,80] name="Number"
        property: Identifier[81,84] name="NaN"
  body[3]: ExpressionStatement[87,125]
    expression: CallExpression[87,124]
      callee: MemberExpression[87,98]
        object: Identifier[87,94] name="console"
        property: Identifier[95,98] name="log"
      arguments: MemberExpression[99,123]
        object: Identifier[99,105] name="Number"
        property: Identifier[106,123] name="NEGATIVE_INFINITY"
  body[4]: ExpressionStatement[126,164]
    expression: CallExpression[126,163]
      callee: MemberExpression[126,137]
        object: Identifier[126,133] name="console"
        property: Identifier[134,137] name="log"
      arguments: MemberExpression[138,162]
        object: Identifier[138,144] name="Number"
        property: Identifier[145,162] name="POSITIVE_INFINITY"
```

## prints {"mode":"beautify"}: code

```
console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);
console.log(Number.NaN);
console.log(Number.NEGATIVE_INFINITY);
console.log(Number.POSITIVE_INFINITY);
```

## prints {"mode":"minify"}: code

```
console.log(Number.MAX_VALUE);console.log(Number.MIN_VALUE);console.log(Number.NaN);console.log(Number.NEGATIVE_INFINITY);console.log(Number.POSITIVE_INFINITY);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
console.log(Number.MAX_VALUE),console.log(Number.MIN_VALUE),console.log(NaN),console.log(-1/0),console.log(1/0);
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"unsafe":true},"mangle":false}: code

```
console.log(Number.MAX_VALUE);console.log(Number.MIN_VALUE);console.log(NaN);console.log(-1/0);console.log(1/0);
```

## prints {"mode":"copy"}: code

```
console.log(Number.MAX_VALUE);
console.log(Number.MIN_VALUE);
console.log(Number.NaN);
console.log(Number.NEGATIVE_INFINITY);
console.log(Number.POSITIVE_INFINITY);

```
