## tokenizes: tokens

```
new[0,3] import[4,10] .[10,11] name[11,17] ([17,18] string[18,21|19,20]="x" )[21,22] .[22,23] name[23,27] ;[27,28] end=28
```

## parses: tree

```
undefined
```

## parses: errors

```
error[4,10]:import-call-not-new-expression
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: import call cannot be the target of `new` (1:4)
```
