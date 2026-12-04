## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,14] {[15,16] name[17,18] }[19,20] name[21,25] string[26,29|27,28]="x" ;[29,30] end=31
```

## parses: tree

```
undefined
```

## parses: errors

```
error[15,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:15)
```
