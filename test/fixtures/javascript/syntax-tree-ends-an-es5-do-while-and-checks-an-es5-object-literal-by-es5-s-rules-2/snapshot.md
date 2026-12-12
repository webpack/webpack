## tokenizes: tokens

```
do[0,2] name[3,4] ;[4,5] while[6,11] ([12,13] name[13,14] )[14,15] name[16,17] ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body[0]: DoWhileStatement[0,15]
    body: ExpressionStatement[3,5]
      expression: Identifier[3,4] name="x"
    test: Identifier[13,14] name="y"
  body[1]: ExpressionStatement[16,18]
    expression: Identifier[16,17] name="z"
```

## prints {"mode":"beautify"}: code

```
do {
  x;
} while (y);
z;
```

## prints {"mode":"minify"}: code

```
do{x}while(y);z;
```

## prints {"mode":"copy"}: code

```
do x; while (y) z;
```
