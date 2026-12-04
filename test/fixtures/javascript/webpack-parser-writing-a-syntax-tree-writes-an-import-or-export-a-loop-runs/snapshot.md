## tokenizes: tokens

```
for[0,3] ([4,5] ;[5,6] ;[6,7] )[7,8] import[9,15] name[16,17] name[18,22] string[23,26|24,25]="b" ;[26,27] end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,15]:unexpected-import-export
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: 'import' and 'export' may only appear at the top level (1:9)
```
