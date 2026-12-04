## tokenizes: tokens

```
([0,1] name[1,6] )[6,7] ;[7,8] end=8
```

## parses: tree

```
Program[0,8] sourceType="module"
  body: ExpressionStatement[0,8]
    expression: Identifier[1,6] name="value"
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
value;
```
