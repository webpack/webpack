## tokenizes: tokens

```
regexp[0,17|1,15|16,17]=/[\p{L}--[a-z]]/v ;[17,18] end=18
```

## parses: tree

```
Program[0,18] sourceType="module"
  body: ExpressionStatement[0,18]
    expression: Literal[0,17] raw="/[\\p{L}--[a-z]]/v"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
/[\p{L}--[a-z]]/v;
```
