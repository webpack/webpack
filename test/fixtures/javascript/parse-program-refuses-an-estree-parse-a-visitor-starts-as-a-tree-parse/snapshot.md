## tokenizes: tokens

```
name[0,1] end=1
```

## parses: tree

```
Program[0,1] sourceType="module"
  body: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="b"
```

## prints {"mode":"beautify"}: code

```
b;
```

## prints {"mode":"copy"}: code

```
b
```
