## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] ;[12,13] import[14,20] name[21,22] =[23,24] name[25,32] ([32,33] string[33,36|34,35]="x" )[36,37] ;[37,38] end=39
```

## parses: tree

```
undefined
```

## parses: errors

```
error[23,24]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (2:9)
```
