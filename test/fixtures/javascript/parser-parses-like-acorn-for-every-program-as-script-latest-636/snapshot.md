## tokenizes: tokens

```
name[0,1] =[2,3] name[4,7] `[7,8] error[8,10]:unterminated-template end=8
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,10]:unterminated-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated template (1:8)
```
