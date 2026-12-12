## tokenizes: tokens

```
if[0,2] ([2,3] name[3,4] )[4,5] name[5,6] ([6,7] )[7,8] ;[8,9] else[9,13] name[14,15] ([15,16] )[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: IfStatement[0,17]
    test: Identifier[3,4] name="y"
    consequent: ExpressionStatement[5,9]
      expression: CallExpression[5,8]
        callee: Identifier[5,6] name="f"
    alternate: ExpressionStatement[14,17]
      expression: CallExpression[14,17]
        callee: Identifier[14,15] name="g"
```

## prints {"mode":"beautify"}: code

```
if (y) f(); else g();
```

## prints {"mode":"minify"}: code

```
if(y)f();else g();
```

## prints {"mode":"minify","compress":{},"mangle":false,"format":{"comments":"some"}}: code

```
y?f():g();
```

## prints {"mode":"copy"}: code

```
if(y)f();else g()
```
