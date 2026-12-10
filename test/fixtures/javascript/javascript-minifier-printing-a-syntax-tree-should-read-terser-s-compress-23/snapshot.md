## tokenizes: tokens

```
name[0,1] ([1,2] name[2,10] )[10,11] ;[11,12] end=12
```

## parses: tree

```
Program[0,12] sourceType="module"
  body: ExpressionStatement[0,12]
    expression: CallExpression[0,11]
      callee: Identifier[0,1] name="x"
      arguments: Identifier[2,10] name="Infinity"
```

## prints {"mode":"beautify"}: code

```
x(Infinity);
```

## prints {"mode":"minify","compress":{},"mangle":false}: code

```
x(1/0);
```
