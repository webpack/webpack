## tokenizes: tokens

```
name[0,7] ([7,8] string[8,13|9,12]="./a" )[13,14] ;[14,15] const[16,21] name[22,23] =[24,25] `[26,27] error[27,30]:unterminated-template end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[27,30]:unterminated-template
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unterminated template (1:27)
```
