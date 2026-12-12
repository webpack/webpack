## tokenizes: tokens

```
do[0,2] name[3,4] while[5,10] ([11,12] name[12,13] )[13,14] name[15,16] end=16
```

## parses: tree

```
Program[0,16] sourceType="module"
  body[0]: DoWhileStatement[0,14]
    body: ExpressionStatement[3,4]
      expression: Identifier[3,4] name="x"
    test: Identifier[12,13] name="a"
  body[1]: ExpressionStatement[15,16]
    expression: Identifier[15,16] name="y"
```

## prints {"mode":"beautify"}: code

```
do {
  x;
} while (a);
y;
```

## prints {"mode":"minify"}: code

```
do{x}while(a);y;
```

## prints {"mode":"copy"}: code

```
do x
while (a) y
```
