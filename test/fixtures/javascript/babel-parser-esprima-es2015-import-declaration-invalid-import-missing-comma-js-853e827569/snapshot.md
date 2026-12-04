## tokenizes: tokens

```
import[0,6] name[7,10] {[11,12] name[13,16] }[17,18] name[19,23] string[24,29|25,28]="bar" ;[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[11,12]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:11)
```
