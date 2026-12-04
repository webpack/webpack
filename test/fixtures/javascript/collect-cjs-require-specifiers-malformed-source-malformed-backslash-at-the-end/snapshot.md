## tokenizes: tokens

```
name[0,7] ([7,8] string[8,13|9,12]="./a" )[13,14] ;[14,15] name[16,23] ([23,24] error[24,30]:unterminated-string end=24
```

## parses: tree

```
undefined
```

## parses: errors

```
error[24,30]:unterminated-string
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated string constant (1:24)
```
