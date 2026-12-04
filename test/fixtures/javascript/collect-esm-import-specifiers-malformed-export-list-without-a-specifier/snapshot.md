## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] name[13,17] ;[17,18] import[19,25] string[26,31|27,30]="./a" ;[31,32] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,18]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:17)
```
