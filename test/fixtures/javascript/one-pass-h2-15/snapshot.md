## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] [[12,13] num[13,14] ,[14,15] ,[16,17] num[18,19] ][19,20] [[20,21] num[21,22] ][22,23] ,[23,24] [[25,26] num[26,27] ,[27,28] num[29,30] ][30,31] [[31,32] +/-[32,33] num[33,34] ][34,35] ,[35,36] [[37,38] num[38,39] ,[39,40] num[41,42] ][42,43] [[43,44] num[44,47] ][47,48] )[48,49] ;[49,50] end=51
```

## parses: tree

```
Program[0,51] sourceType="module"
  body: ExpressionStatement[0,50]
    expression: CallExpression[0,49]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: MemberExpression[12,23] computed
        object: ArrayExpression[12,20]
          elements[0]: Literal[13,14] value=1 raw="1"
          elements[1]: null
          elements[2]: Literal[18,19] value=2 raw="2"
        property: Literal[21,22] value=1 raw="1"
      arguments[1]: MemberExpression[25,35] computed
        object: ArrayExpression[25,31]
          elements[0]: Literal[26,27] value=1 raw="1"
          elements[1]: Literal[29,30] value=2 raw="2"
        property: UnaryExpression[32,34] prefix operator="-"
          argument: Literal[33,34] value=2 raw="2"
      arguments[2]: MemberExpression[37,48] computed
        object: ArrayExpression[37,43]
          elements[0]: Literal[38,39] value=1 raw="1"
          elements[1]: Literal[41,42] value=2 raw="2"
        property: Literal[44,47] value=1.5 raw="1.5"
```

## prints {"mode":"beautify"}: code

```
console.log([1, , 2][1], [1, 2][-2], [1, 2][1.5]);
```

## prints {"mode":"minify"}: code

```
console.log([1,,2][1],[1,2][-2],[1,2][1.5]);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(void 0,void 0,void 0);
```

## prints {"mode":"copy"}: code

```
console.log([1, , 2][1], [1, 2][-2], [1, 2][1.5]);

```
