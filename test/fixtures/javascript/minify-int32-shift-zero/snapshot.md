## tokenizes: tokens

```
name[0,7] .[7,8] name[8,11] ([11,12] ([12,13] num[13,14] &[14,15] num[15,16] )[16,17] <</>>/>>>[17,19] num[19,20] ,[20,21] !/~[21,22] num[22,23] |[23,24] num[24,25] )[25,26] ;[26,27] end=28
```

## parses: tree

```
Program[0,28] sourceType="module"
  body: ExpressionStatement[0,27]
    expression: CallExpression[0,26]
      callee: MemberExpression[0,11]
        object: Identifier[0,7] name="console"
        property: Identifier[8,11] name="log"
      arguments[0]: BinaryExpression[12,20] operator=">>"
        left: BinaryExpression[13,16] operator="&"
          left: Literal[13,14] value=3 raw="3"
          right: Literal[15,16] value=1 raw="1"
        right: Literal[19,20] value=0 raw="0"
      arguments[1]: BinaryExpression[21,25] operator="|"
        left: UnaryExpression[21,23] prefix operator="~"
          argument: Literal[22,23] value=2 raw="2"
        right: Literal[24,25] value=0 raw="0"
```

## prints {"mode":"beautify"}: code

```
console.log((3 & 1) >> 0, ~2 | 0);
```

## prints {"mode":"minify"}: code

```
console.log((3&1)>>0,~2|0);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
console.log(1,-3);
```

## prints {"mode":"copy"}: code

```
console.log((3&1)>>0,~2|0);

```
