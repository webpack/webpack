## tokenizes: tokens

```
name[0,4] end=5
```

## parses: tree

```
Program[0,5] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Identifier[0,4] name="_123"
```

## prints {"mode":"beautify"}: code

```
_123;
```

## prints {"mode":"copy"}: code

```
_123

```
