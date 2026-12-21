## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] name[12,18] .[18,19] name[19,35] )[35,36] ;[36,37] name[38,45] .[45,46] name[46,49] ([49,50] name[50,56] .[56,57] name[57,66] )[66,67] ;[67,68] name[69,76] .[76,77] name[77,80] ([80,81] name[81,87] .[87,88] name[88,91] )[91,92] ;[92,93] name[94,101] .[101,102] name[102,105] ([105,106] name[106,112] .[112,113] name[113,130] )[130,131] ;[131,132] name[133,140] .[140,141] name[141,144] ([144,145] name[145,151] .[151,152] name[152,169] )[169,170] ;[170,171] end=172
```

## parses: tree

```
Program[0,172] sourceType="module"
  body[0]: ExpressionStatement[0,37]
    expression: CallExpression[0,36]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: MemberExpression[12,35]
        object: Identifier[12,18] name="Number"
        property: Identifier[19,35] name="MAX_SAFE_INTEGER"
  body[1]: ExpressionStatement[38,68]
    expression: CallExpression[38,67]
      callee: MemberExpression[38,49]
        object: Identifier[38,45] name="console"
        property: Identifier[46,49] name="log"
      arguments: MemberExpression[50,66]
        object: Identifier[50,56] name="Number"
        property: Identifier[57,66] name="MIN_VALUE"
  body[2]: ExpressionStatement[69,93]
    expression: CallExpression[69,92]
      callee: MemberExpression[69,80]
        object: Identifier[69,76] name="console"
        property: Identifier[77,80] name="log"
      arguments: MemberExpression[81,91]
        object: Identifier[81,87] name="Number"
        property: Identifier[88,91] name="NaN"
  body[3]: ExpressionStatement[94,132]
    expression: CallExpression[94,131]
      callee: MemberExpression[94,105]
        object: Identifier[94,101] name="console"
        property: Identifier[102,105] name="log"
      arguments: MemberExpression[106,130]
        object: Identifier[106,112] name="Number"
        property: Identifier[113,130] name="NEGATIVE_INFINITY"
  body[4]: ExpressionStatement[133,171]
    expression: CallExpression[133,170]
      callee: MemberExpression[133,144]
        object: Identifier[133,140] name="console"
        property: Identifier[141,144] name="log"
      arguments: MemberExpression[145,169]
        object: Identifier[145,151] name="Number"
        property: Identifier[152,169] name="POSITIVE_INFINITY"
```

## prints {"mode":"beautify"}: code

```
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_VALUE);
console.log(Number.NaN);
console.log(Number.NEGATIVE_INFINITY);
console.log(Number.POSITIVE_INFINITY);
```

## prints {"mode":"minify"}: code

```
console.log(Number.MAX_SAFE_INTEGER);console.log(Number.MIN_VALUE);console.log(Number.NaN);console.log(Number.NEGATIVE_INFINITY);console.log(Number.POSITIVE_INFINITY);
```

## prints {"mode":"minify","compress":{"passes":2,"ecma":2020},"mangle":true,"ecma":2020}: code

```
console.log(2**53-1),console.log(5e-324),console.log(NaN),console.log(-1/0),console.log(1/0);
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"unsafe":true},"mangle":false}: code

```
console.log(Number.MAX_SAFE_INTEGER);console.log(5e-324);console.log(NaN);console.log(-1/0);console.log(1/0);
```

## prints {"mode":"copy"}: code

```
console.log(Number.MAX_SAFE_INTEGER);
console.log(Number.MIN_VALUE);
console.log(Number.NaN);
console.log(Number.NEGATIVE_INFINITY);
console.log(Number.POSITIVE_INFINITY);

```
