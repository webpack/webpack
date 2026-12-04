## tokenizes: tokens

```
import[0,6] string[7,12|8,11]="./a" ;[12,13] `[14,15] template[15,15] ${[15,17] {[17,18] end=18
```

## parses: tree

```
undefined
```

## parses: errors

```
error[18,18]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:18)
```
