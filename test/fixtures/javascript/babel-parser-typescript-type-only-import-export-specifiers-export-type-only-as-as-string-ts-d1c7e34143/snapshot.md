## tokenizes: tokens

```
export[0,6] {[7,8] name[9,13] name[14,16] name[17,19] string[20,23|21,22]="a" }[24,25] name[26,30] string[31,34|32,33]="m" ;[34,35] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[20,23]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:20)
```
