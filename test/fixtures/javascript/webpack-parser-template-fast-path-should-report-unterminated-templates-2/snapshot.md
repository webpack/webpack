## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] `[10,11] template[11,16] ${[16,18] name[18,19] }[19,20] error[20,31]:unterminated-template end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,31]:unterminated-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated template (1:20)
```
