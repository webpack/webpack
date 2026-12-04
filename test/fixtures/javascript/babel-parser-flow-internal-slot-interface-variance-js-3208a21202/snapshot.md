## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] +/-[14,15] [[15,16] [[16,17] name[17,20] ][20,21] ][21,22] ([22,23] )[23,24] :[24,25] name[26,27] }[28,29] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
