## tokenizes: tokens

```
new[0,3] import[4,10] .[10,11] name[11,16] ([16,17] string[17,20|18,19]="x" )[20,21] .[21,22] name[22,26] ;[26,27] end=27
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
