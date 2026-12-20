## tokenizes: tokens

```
while[0,5] ([6,7] name[7,8] )[8,9] do[10,12] name[13,14] ;[14,15] while[16,21] ([22,23] name[23,24] )[24,25] end=25
```

## parses: tree

```
Program[0,25] sourceType="module"
  body: WhileStatement[0,25]
    test: Identifier[7,8] name="x"
    body: DoWhileStatement[10,25]
      body: ExpressionStatement[13,15]
        expression: Identifier[13,14] name="y"
      test: Identifier[23,24] name="z"
```

## prints {"mode":"beautify"}: code

```
while (x) do {
  y;
} while (z);
```

## prints {"mode":"minify"}: code

```
while(x)do{y}while(z);
```

## prints {"mode":"copy"}: code

```
while (x) do y; while (z)
```
