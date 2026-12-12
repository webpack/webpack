## tokenizes: tokens

```
name[0,1] end=2
```

## parses: tree

```
Program[0,2] sourceType="module"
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
