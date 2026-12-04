## tokenizes: tokens

```
try[0,3] {[4,5] }[5,6] catch[7,12] ([13,14] void[14,18] )[18,19] {[20,21] }[21,22] end=23
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,18]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'void' (1:14)
```
