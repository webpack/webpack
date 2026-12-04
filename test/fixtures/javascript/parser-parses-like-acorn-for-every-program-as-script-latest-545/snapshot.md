## tokenizes: tokens

```
if[0,2] ([3,4] name[4,5] )[5,6] {[7,8] import[9,15] name[16,17] name[18,22] string[23,26|24,25]="c" ;[26,27] }[28,29] end=29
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
