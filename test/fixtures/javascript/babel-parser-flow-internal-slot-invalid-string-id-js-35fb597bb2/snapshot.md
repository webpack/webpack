## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] [[14,15] [[15,16] string[16,19|17,18]="K" ][19,20] ][20,21] :[21,22] name[23,29] }[30,31] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
warning[0,9]:unexpected-reserved-word error[10,11]:unexpected-token
```

## prints {"mode":"beautify"}: code

```
throws: The keyword 'interface' is reserved (1:0)
```
