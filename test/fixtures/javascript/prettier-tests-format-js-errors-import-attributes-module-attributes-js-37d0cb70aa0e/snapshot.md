## tokenizes: tokens

```
import[0,6] name[7,10] name[11,15] string[16,26|17,25]="foo.json" with[27,31] name[32,36] :[36,37] string[38,44|39,43]="json" ;[44,45] end=46
```

## parses: tree

```
undefined
```

## parses: errors

```
error[32,36]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: Unexpected token (1:32)
```
