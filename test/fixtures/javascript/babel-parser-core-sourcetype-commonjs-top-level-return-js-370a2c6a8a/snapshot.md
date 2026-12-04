## tokenizes: tokens

```
return[0,6] {[7,8] }[8,9] /[10,11] num[12,13] end=13
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,6]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (1:0)
```
