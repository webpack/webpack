## tokenizes: tokens

```
name[0,1] =[2,3] name[4,7] `[7,8] invalidTemplate[8,10] ${[10,12] `[12,13] error[13,14]:unterminated-template end=13
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,14]:unterminated-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated template (1:13)
```
