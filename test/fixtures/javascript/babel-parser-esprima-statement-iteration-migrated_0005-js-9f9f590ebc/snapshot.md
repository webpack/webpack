## tokenizes: tokens

```
do[0,2] name[3,7] ([7,8] )[8,9] ;[10,11] while[11,16] ([17,18] true[18,22] )[22,23] end=24
```

## parses: tree

```
Program[0,24] sourceType="module"
  body: DoWhileStatement[0,23]
    body: ExpressionStatement[3,11]
      expression: CallExpression[3,9]
        callee: Identifier[3,7] name="that"
    test: Literal[18,22] value=true raw="true"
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
do that()
;while (true)

```
