## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] name[5,6] ([6,7] )[7,8] ;[8,9] else[9,13] comment[13,21|15,19|13,15]/* name[21,22] ([22,23] )[23,24] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: IfStatement[0,24]
    test: Identifier[3,4] name="y"
    consequent: ExpressionStatement[5,9]
      expression: CallExpression[5,8]
        callee: Identifier[5,6] name="f"
    alternate: ExpressionStatement[21,24]
      expression: CallExpression[21,24]
        callee: Identifier[21,22] name="f"
```

## prints {"mode":"beautify"}: code

```
if (y) f(); else f();
```

## prints {"mode":"minify"}: code

```
if(y)f();else f();
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
if(y)f();else/*! c */f();
```

## prints {"mode":"copy"}: code

```
if(y)f();else/*! c */f()
```
