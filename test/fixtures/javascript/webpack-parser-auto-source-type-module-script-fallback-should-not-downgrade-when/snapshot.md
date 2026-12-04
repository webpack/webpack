## tokenizes: tokens

```
import[0,6] name[7,8] name[9,13] string[14,19|15,18]="./x" ;[19,20] return[21,27] ;[27,28] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
error[21,27]:illegal-return
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'return' outside of function (2:0)
```
