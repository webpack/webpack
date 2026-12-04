## tokenizes: tokens

```
name[0,9] name[10,13] {[14,15] name[18,21] name[22,25] ([25,26] this[26,30] :[30,31] name[32,35] )[35,36] ;[36,37] name[40,43] name[44,47] ([47,48] this[48,52] :[52,53] name[54,57] )[57,58] ;[58,59] }[60,61] end=62
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
