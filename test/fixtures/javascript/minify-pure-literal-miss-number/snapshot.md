## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] [[12,13] num[13,14] ,[14,15] num[16,17] ,[17,18] num[19,20] ,[20,21] num[22,23] ][23,24] .[24,25] name[25,26] +/-[27,28] num[29,30] ,[30,31] [[32,33] num[33,34] ,[34,35] num[36,37] ,[37,38] num[39,40] ,[40,41] num[42,43] ][43,44] [[44,45] string[45,48|46,47]="a" ][48,49] +/-[50,51] num[52,53] ,[53,54] [[55,56] num[56,57] ,[57,58] num[59,60] ,[60,61] num[62,63] ,[63,64] num[65,66] ][66,67] [[67,68] num[68,72] ][72,73] +/-[74,75] num[76,77] )[77,78] ;[78,79] end=80
```

## parses: tree

```
Program[0,80] sourceType="module"
  body: ExpressionStatement[0,79]
    expression: CallExpression[0,78]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: BinaryExpression[12,30] operator="+"
        left: MemberExpression[12,26]
          object: ArrayExpression[12,24]
            elements[0]: Literal[13,14] value=1 raw="1"
            elements[1]: Literal[16,17] value=2 raw="2"
            elements[2]: Literal[19,20] value=3 raw="3"
            elements[3]: Literal[22,23] value=4 raw="4"
          property: Identifier[25,26] name="a"
        right: Literal[29,30] value=1 raw="1"
      arguments[1]: BinaryExpression[32,53] operator="+"
        left: MemberExpression[32,49] computed
          object: ArrayExpression[32,44]
            elements[0]: Literal[33,34] value=1 raw="1"
            elements[1]: Literal[36,37] value=2 raw="2"
            elements[2]: Literal[39,40] value=3 raw="3"
            elements[3]: Literal[42,43] value=4 raw="4"
          property: Literal[45,48] value="a" raw="\"a\""
        right: Literal[52,53] value=1 raw="1"
      arguments[2]: BinaryExpression[55,77] operator="+"
        left: MemberExpression[55,73] computed
          object: ArrayExpression[55,67]
            elements[0]: Literal[56,57] value=1 raw="1"
            elements[1]: Literal[59,60] value=2 raw="2"
            elements[2]: Literal[62,63] value=3 raw="3"
            elements[3]: Literal[65,66] value=4 raw="4"
          property: Literal[68,72] value=3.14 raw="3.14"
        right: Literal[76,77] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
console.log([1, 2, 3, 4].a + 1, [1, 2, 3, 4]["a"] + 1, [1, 2, 3, 4][3.14] + 1);
```

## prints {"mode":"minify"}: code

```
console.log([1,2,3,4].a+1,[1,2,3,4]["a"]+1,[1,2,3,4][3.14]+1);
```

## prints {"mode":"minify","compress":{"defaults":false,"evaluate":true,"unsafe":true},"mangle":false}: code

```
console.log(NaN,NaN,NaN);
```

## prints {"mode":"copy"}: code

```
console.log([1, 2, 3, 4].a + 1, [1, 2, 3, 4]["a"] + 1, [1, 2, 3, 4][3.14] + 1);

```
