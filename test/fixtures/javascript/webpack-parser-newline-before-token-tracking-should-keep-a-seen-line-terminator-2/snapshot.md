## tokenizes: tokens

```
name[0,1] ;[1,2] end=3
```

## parses: tree

```
Program[0,3] sourceType="module"
  body: ExpressionStatement[0,2]
    expression: Identifier[0,1] name="a"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
a;
```
