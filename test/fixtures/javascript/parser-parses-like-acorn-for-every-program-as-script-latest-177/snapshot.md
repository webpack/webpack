## tokenizes: tokens

```
import[0,6] {[7,8] name[9,10] name[11,13] default[14,21] }[22,23] name[24,28] string[29,32|30,31]="a" ;[32,33] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,21]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'default' (1:14)
```
