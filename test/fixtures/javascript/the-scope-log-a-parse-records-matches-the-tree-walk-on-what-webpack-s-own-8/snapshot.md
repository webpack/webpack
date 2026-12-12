## tokenizes: tokens

```
do[0,2] ;[3,4] while[5,10] ([11,12] num[12,13] )[13,14] name[15,16] ;[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="module"
  body[0]: DoWhileStatement[0,14]
    body: EmptyStatement[3,4]
    test: Literal[12,13] value=0 raw="0"
  body[1]: ExpressionStatement[15,17]
    expression: Identifier[15,16] name="x"
```

## prints {"mode":"beautify"}: code

```
do {} while (0);
x;
```

## prints {"mode":"minify"}: code

```
do{}while(0);x;
```

## prints {"mode":"copy"}: code

```
do ; while (0) x;
```
