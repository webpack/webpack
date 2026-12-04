## tokenizes: tokens

```
export[0,6] {[7,8] string[9,12|10,11]="a" }[13,14] ;[14,15] end=15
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
