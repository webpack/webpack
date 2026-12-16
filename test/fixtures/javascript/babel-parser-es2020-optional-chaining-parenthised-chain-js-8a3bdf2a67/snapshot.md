## tokenizes: tokens

```
([0,1] name[1,2] ?.[2,4] name[4,5] )[5,6] .[6,7] name[7,8] ;[8,9] ([11,12] name[12,13] ?.[13,15] name[15,16] )[16,17] .[17,18] name[18,19] ([19,20] )[20,21] ;[21,22] ([24,25] name[25,26] ?.[26,28] name[28,29] )[29,30] ?.[30,32] name[32,33] .[33,34] name[34,35] ?.[35,37] name[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: ExpressionStatement[0,9]
    expression: MemberExpression[0,8]
      object: ChainExpression[1,5]
        expression: MemberExpression[1,5] optional
          object: Identifier[1,2] name="a"
          property: Identifier[4,5] name="b"
      property: Identifier[7,8] name="c"
  body[1]: ExpressionStatement[11,22]
    expression: CallExpression[11,21]
      callee: MemberExpression[11,19]
        object: ChainExpression[12,16]
          expression: MemberExpression[12,16] optional
            object: Identifier[12,13] name="a"
            property: Identifier[15,16] name="b"
        property: Identifier[18,19] name="c"
  body[2]: ExpressionStatement[24,39]
    expression: ChainExpression[24,38]
      expression: MemberExpression[24,38] optional
        object: MemberExpression[24,35]
          object: MemberExpression[24,33] optional
            object: ChainExpression[25,29]
              expression: MemberExpression[25,29] optional
                object: Identifier[25,26] name="a"
                property: Identifier[28,29] name="b"
            property: Identifier[32,33] name="c"
          property: Identifier[34,35] name="d"
        property: Identifier[37,38] name="e"
```

## prints {"mode":"beautify"}: code

```
(a?.b).c;

(a?.b).c();

(a?.b)?.c.d?.e;
```

## prints {"mode":"minify"}: code

```
(a?.b).c;(a?.b).c();(a?.b)?.c.d?.e;
```

## prints {"mode":"copy"}: code

```
(a?.b).c;

(a?.b).c();

(a?.b)?.c.d?.e;
```
