## tokenizes: tokens

```
export[0,6] *[7,8] name[9,11] name[12,14] {[15,16] name[17,18] name[19,21] name[22,23] }[24,25] name[26,30] string[31,34|32,33]="x" ;[34,35] end=36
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
