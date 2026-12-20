## tokenizes: tokens

```
name[0,1] =[1,2] name[2,3] &&[3,5] comment[5,10|7,8|5,7]/* ([10,11] name[11,12] &&[12,14] name[14,15] )[15,16] ;[16,17] name[17,18] =[18,19] ([19,20] name[20,21] |[21,22] name[22,23] comment[23,28|25,26|23,25]/* )[28,29] ==/!=/===/!==[29,32] num[32,33] ?[33,34] num[34,35] :[35,36] num[36,37] end=37
```

## parses: tree

```
Program[0,37] sourceType="module"
  body[0]: ExpressionStatement[0,17]
    expression: AssignmentExpression[0,16] operator="="
      left: Identifier[0,1] name="x"
      right: LogicalExpression[2,16] operator="&&"
        left: Identifier[2,3] name="a"
        right: LogicalExpression[11,15] operator="&&"
          left: Identifier[11,12] name="b"
          right: Identifier[14,15] name="c"
  body[1]: ExpressionStatement[17,37]
    expression: AssignmentExpression[17,37] operator="="
      left: Identifier[17,18] name="x"
      right: ConditionalExpression[19,37]
        test: BinaryExpression[19,33] operator="!=="
          left: BinaryExpression[20,23] operator="|"
            left: Identifier[20,21] name="a"
            right: Identifier[22,23] name="b"
          right: Literal[32,33] value=0 raw="0"
        consequent: Literal[34,35] value=1 raw="1"
        alternate: Literal[36,37] value=2 raw="2"
```

## prints {"mode":"beautify"}: code

```
x = a && (b && c);
x = (a | b) !== 0 ? 1 : 2;
```

## prints {"mode":"minify"}: code

```
x=a&&(b&&c);x=(a|b)!==0?1:2;
```

## prints {"mode":"minify","compress":{"toplevel":false},"mangle":false,"format":{"comments":"all"}}: code

```
x=a&&(/*c*/b&&c),x=(a|b/*d*/)!==0?1:2;
```

## prints {"mode":"copy"}: code

```
x=a&&/*c*/(b&&c);x=(a|b/*d*/)!==0?1:2
```
