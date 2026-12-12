## tokenizes: tokens

```
name[0,1] end=1
```

## parses: tree

```
Program[0,1] sourceType="module"
  body: ExpressionStatement[0,1]
    expression: Identifier[0,1] name="a"
```

## prints {"mode":"beautify"}: code

```
a;
```

## prints {"mode":"copy"}: code

```
a
```
