## tokenizes: tokens

```
length 491, sha256 a46114296a1a93df
name[0,7] .[7,8] name[8,11] ([11,12] [[12,13] num[13,14] ,[14,15] num[15,16] ,[16,17] num[17,18] ,[18,19] num[19,20] ,[20,21] num[21,22] ,[22,23] num[23,24] ,[24,25] num[25,26] ,[26,27] num[27,28] ,[2
…
7,38] ,[38,39] num[39,40] ,[40,41] num[41,42] ,[42,43] num[43,44] ,[44,45] num[45,46] ,[46,47] num[47,48] ,[48,49] num[49,50] ,[50,51] num[51,52] ][52,53] .[53,54] name[54,60] )[60,61] ;[61,62] end=62
```

## parses: tree

```
length 1454, sha256 4cac9a867fdc7f0f
Program[0,62] sourceType="module"
  body: ExpressionStatement[0,62]
    expression: CallExpression[0,61]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        pro
…
ents[17]: Literal[47,48] value=7 raw="7"
          elements[18]: Literal[49,50] value=7 raw="7"
          elements[19]: Literal[51,52] value=7 raw="7"
        property: Identifier[54,60] name="length"
```

## prints {"mode":"beautify"}: code

```
console.log(
  [7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7, 7].length
);
```

## prints {"mode":"minify"}: code

```
console.log([7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7].length);
```

## prints {"mode":"minify","compress":{},"mangle":{}}: code

```
console.log(20);
```

## prints {"mode":"copy"}: code

```
console.log([7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7,7].length);
```
