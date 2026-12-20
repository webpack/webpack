## tokenizes: tokens

```
name[0,1] comment[2,24|5,24|2,5]--> end=24
```

## parses: tree

```
Program[0,24] sourceType="script"
  body: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="a"
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (2:2)
```
