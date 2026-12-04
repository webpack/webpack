## tokenizes: tokens

```
export[0,6] name[7,11] *[12,13] name[14,16] name[17,19] {[20,21] name[22,23] }[24,25] name[26,30] string[31,34|32,33]="x" ;[34,35] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,11]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
