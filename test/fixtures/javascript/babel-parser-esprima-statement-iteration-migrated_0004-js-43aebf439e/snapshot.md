## tokenizes: tokens

```
do[0,2] name[3,7] ([7,8] )[8,9] ;[9,10] while[10,15] ([16,17] true[17,21] )[21,22] end=23
```

## parses: tree

```
Program[0,23] sourceType="module"
  body: DoWhileStatement[0,22]
    body: ExpressionStatement[3,10]
      expression: CallExpression[3,9]
        callee: Identifier[3,7] name="that"
    test: Literal[17,21] value=true raw="true"
```

## prints {"mode":"beautify"}: code

```
do {
  that();
} while (true);
```

## prints {"mode":"minify"}: code

```
do{that()}while(true);
```

## prints {"mode":"copy"}: code

```
do that();while (true)

```
