## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] ,[10,11] string[12,15|13,14]="a" }[16,17] name[18,20] name[21,23] name[24,28] string[29,32|30,31]="x" ;[32,33] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[12,15]:duplicate-export error[12,15]:export-binding-is-string
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Duplicate export 'a' (1:12)
```
