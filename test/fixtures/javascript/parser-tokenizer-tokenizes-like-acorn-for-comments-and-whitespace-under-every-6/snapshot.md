## tokenizes: tokens

```
name[0,1] comment[2,7|4,5|2,4]/* comment[8,38|11,38|8,11]--> end=38
```

## parses: tree

```
Program[0,38] sourceType="script"
  body: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:5)
```
