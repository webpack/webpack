## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] regexp[7,10|8,9]=/=/ .[10,11] name[11,15] ([15,16] name[16,17] )[17,18] ;[18,19] if[20,22] ([23,24] name[24,25] )[25,26] regexp[27,30|28,29]=/x/ .[30,31] name[31,35] ([35,36] name[36,37] )[37,38] ;[38,39] end=39
```

## parses: tree

```
Program[0,39] sourceType="module"
  body[0]: IfStatement[0,19]
    test: Identifier[4,5] name="a"
    consequent: ExpressionStatement[7,19]
      expression: CallExpression[7,18]
        callee: MemberExpression[7,15]
          object: Literal[7,10] raw="/=/"
          property: Identifier[11,15] name="test"
        arguments: Identifier[16,17] name="b"
  body[1]: IfStatement[20,39]
    test: Identifier[24,25] name="a"
    consequent: ExpressionStatement[27,39]
      expression: CallExpression[27,38]
        callee: MemberExpression[27,35]
          object: Literal[27,30] raw="/x/"
          property: Identifier[31,35] name="test"
        arguments: Identifier[36,37] name="b"
```

## prints {"mode":"beautify"}: code

```
if (a) /=/.test(b);
if (a) /x/.test(b);
```

## prints {"mode":"minify"}: code

```
if(a)/=/.test(b);if(a)/x/.test(b);
```

## prints {"mode":"copy"}: code

```
if (a) /=/.test(b); if (a) /x/.test(b);
```
