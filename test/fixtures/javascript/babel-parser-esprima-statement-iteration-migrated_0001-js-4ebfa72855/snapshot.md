## tokenizes: tokens

```
do[0,2] name[3,7] ([7,8] )[8,9] ;[9,10] while[11,16] ([17,18] true[18,22] )[22,23] ;[23,24] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: DoWhileStatement[0,24]
    body: ExpressionStatement[3,10]
      expression: CallExpression[3,9]
        callee: Identifier[3,7] name="keep"
    test: Literal[18,22] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
do {
  keep();
} while (true);
```

## prints {"mode":"minify"}: code

```
do{keep()}while(true);
```

## prints {"mode":"copy"}: code

```
do keep(); while (true);

```
