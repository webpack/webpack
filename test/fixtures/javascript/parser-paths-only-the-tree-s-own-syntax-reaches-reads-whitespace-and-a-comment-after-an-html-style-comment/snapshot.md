## tokenizes: tokens

```
comment[0,6|4,6|0,4]<!-- comment[8,15|10,13|8,10]/* name[16,17] end=17
```

## parses: tree

```
Program[0,17] sourceType="script"
  body: ExpressionStatement[16,17]
    expression: Identifier[16,17] name="y"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:0)
```
