## tokenizes: tokens

```
import[0,6] {[7,8] name[9,13] name[14,17] name[18,20] string[21,26|22,25]="bar" }[27,28] name[29,33] string[34,39|35,38]="mod" ;[39,40] end=41
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,17]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:14)
```
