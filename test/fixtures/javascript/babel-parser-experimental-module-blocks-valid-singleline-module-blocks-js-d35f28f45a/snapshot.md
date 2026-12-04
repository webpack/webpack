## tokenizes: tokens

```
const[0,5] name[6,7] =[8,9] name[10,16] {[17,18] export[19,25] const[26,31] name[32,35] =[36,37] string[38,43|39,42]="foo" }[44,45] ;[45,46] end=47
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,18]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:17)
```
