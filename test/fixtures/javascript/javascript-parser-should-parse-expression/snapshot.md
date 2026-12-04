## tokenizes: tokens

```
name[0,3] ;[3,4] end=4
```

## parses: tree

```
Program[0,4] sourceType="module"
  body: ExpressionStatement[0,4]
    expression: Identifier[0,3] name="fgh"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
fgh;
```
