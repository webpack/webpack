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

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
_123;
```
