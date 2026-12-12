## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] name[5,6] ([6,7] comment[7,15|9,13|7,9]/* num[15,16] )[16,17] ;[17,18] else[18,22] name[23,24] ([24,25] comment[25,33|27,31|25,27]/* num[33,34] )[34,35] end=35
```

## parses: tree

```
Program[0,35] sourceType="module"
  body: IfStatement[0,35]
    test: Identifier[3,4] name="y"
    consequent: ExpressionStatement[5,18]
      expression: CallExpression[5,17]
        callee: Identifier[5,6] name="f"
        arguments: Literal[15,16] value=1 raw="1"
    alternate: ExpressionStatement[23,35]
      expression: CallExpression[23,35]
        callee: Identifier[23,24] name="f"
        arguments: Literal[33,34] value=1 raw="1"
```

## prints {"mode":"beautify"}: code

```
if (y) f(1); else f(1);
```

## prints {"mode":"minify"}: code

```
if(y)f(1);else f(1);
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
y?f(/*! c */1):f(/*! c */1);
```

## prints {"mode":"copy"}: code

```
if(y)f(/*! c */1);else f(/*! c */1)
```
