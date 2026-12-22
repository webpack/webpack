## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] [[12,13] num[13,14] +/-[15,16] num[17,18] ,[18,19] num[20,21] +/-[22,23] num[24,25] ,[25,26] num[27,29] +/-[30,31] num[32,33] ,[33,34] num[35,37] +/-[38,39] num[40,41] ,[41,42] num[43,46] +/-[47,48] num[49,50] ,[50,51] num[52,55] +/-[56,57] num[58,59] ][59,60] .[60,61] name[61,65] ([65,66] )[66,67] )[67,68] ;[68,69] end=70
```

## parses: tree

```
Program[0,70] sourceType="module"
  body: ExpressionStatement[0,69]
    expression: CallExpression[0,68]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments: CallExpression[12,67]
        callee: MemberExpression[12,65]
          object: ArrayExpression[12,60]
            elements[0]: BinaryExpression[13,18] operator="+"
              left: Literal[13,14] value=8 raw="8"
              right: Literal[17,18] value=1 raw="1"
            elements[1]: BinaryExpression[20,25] operator="+"
              left: Literal[20,21] value=9 raw="9"
              right: Literal[24,25] value=1 raw="1"
            elements[2]: BinaryExpression[27,33] operator="+"
              left: Literal[27,29] value=98 raw="98"
              right: Literal[32,33] value=1 raw="1"
            elements[3]: BinaryExpression[35,41] operator="+"
              left: Literal[35,37] value=99 raw="99"
              right: Literal[40,41] value=1 raw="1"
            elements[4]: BinaryExpression[43,50] operator="+"
              left: Literal[43,46] value=998 raw="998"
              right: Literal[49,50] value=1 raw="1"
            elements[5]: BinaryExpression[52,59] operator="+"
              left: Literal[52,55] value=999 raw="999"
              right: Literal[58,59] value=1 raw="1"
          property: Identifier[61,65] name="join"
```

## prints {"mode":"beautify"}: code

```
console.log([8 + 1, 9 + 1, 98 + 1, 99 + 1, 998 + 1, 999 + 1].join());
```

## prints {"mode":"minify"}: code

```
console.log([8+1,9+1,98+1,99+1,998+1,999+1].join());
```

## prints {"mode":"minify","compress":{},"mangle":{},"sourceType":"script"}: code

```
console.log("9,10,99,100,999,1000");
```

## prints {"mode":"copy"}: code

```
console.log([8 + 1, 9 + 1, 98 + 1, 99 + 1, 998 + 1, 999 + 1].join());

```
