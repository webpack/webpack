## tokenizes: tokens

```
export[0,6] {[7,8] string[9,12|10,11]="a" name[13,15] name[16,17] }[18,19] ;[19,20] end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,12]:export-binding-is-string
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: A string literal cannot be used as an exported binding without `from`. (1:9)
```
