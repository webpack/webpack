## tokenizes: tokens

```
name[0,7] ([7,8] string[8,13|9,12]="./a" )[13,14] ;[14,15] const[16,21] name[22,23] =[24,25] error[26,30]:unterminated-string end=26
```

## parses: tree

```
undefined
```

## parses: errors

```
error[26,30]:unterminated-string
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated string constant (1:26)
```
