## tokenizes: tokens

```
import[0,6] .[6,7] name[7,11] .[11,12] name[12,15] ;[15,16] return[17,23] ;[23,24] end=24
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,23]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (2:0)
```
