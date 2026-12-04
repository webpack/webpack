## tokenizes: tokens

```
name[0,3] name[4,5] ;[5,6] for[7,10] ([11,12] name[12,13] name[14,16] name[17,18] )[18,19] export[20,26] {[27,28] name[29,30] }[31,32] ;[32,33] end=33
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,26]:unexpected-import-export
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'import' and 'export' may only appear at the top level (1:20)
```
