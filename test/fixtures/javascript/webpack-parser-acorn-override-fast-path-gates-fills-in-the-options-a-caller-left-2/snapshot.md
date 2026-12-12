## tokenizes: tokens

```
name[0,1] end=1
```

## parses: tree

```
Program[0,1] sourceType="module"
  body: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="x"
```

## prints {"mode":"beautify"}: code

```
x;
```

## prints {"mode":"copy"}: code

```
x
```
