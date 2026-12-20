## tokenizes: tokens

```
name[0,9] name[10,11] {[12,13] privateId[16,18|17,18]="p" :[18,19] name[20,26] }[27,28] end=29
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
