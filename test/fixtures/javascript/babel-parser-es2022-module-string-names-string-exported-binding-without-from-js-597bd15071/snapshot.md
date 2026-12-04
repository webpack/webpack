## tokenizes: tokens

```
export[0,6] {[7,8] string[9,22|10,21]="學而時習之，不亦說乎？" ,[22,23] string[24,33|25,32]="吾道一以貫之。" name[34,36] string[37,42|38,41]="忠恕。" }[43,44] ;[44,45] end=46
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,22]:export-binding-is-string
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: A string literal cannot be used as an exported binding without `from`. (1:9)
```
