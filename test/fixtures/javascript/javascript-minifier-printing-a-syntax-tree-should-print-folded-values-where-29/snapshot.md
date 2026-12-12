## tokenizes: tokens

```
do[0,2] name[3,4] ([4,5] )[5,6] ;[6,7] while[8,13] ([14,15] name[15,16] )[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body: DoWhileStatement[0,17]
    body: ExpressionStatement[3,7]
      expression: CallExpression[3,6]
        callee: Identifier[3,4] name="x"
    test: Identifier[15,16] name="y"
```

## prints {"mode":"beautify"}: code

```
do {
  x();
} while (y);
```

## prints {"mode":"minify"}: code

```
do{x()}while(y);
```

## prints {"mode":"minify","compress":{},"mangle":true,"module":true}: code

```
do{x()}while(y);
```

## prints {"mode":"copy"}: code

```
do x(); while (y)
```
