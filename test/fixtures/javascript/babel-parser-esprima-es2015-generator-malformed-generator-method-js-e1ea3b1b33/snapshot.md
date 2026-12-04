## tokenizes: tokens

```
([0,1] {[1,2] *[3,4] }[5,6] )[6,7] end=8
```

## parses: tree

```
undefined
```

## parses: errors

```
error[5,6]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:5)
```
