## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] name[11,13] string[14,22|15,21]="\ud800" }[23,24] ;[24,25] var[26,29] name[30,31] ;[31,32] end=32
```

## parses: tree

```
undefined
```

## parses: errors

```
error[14,22]:module-export-name-has-lone-surrogate
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: An export name cannot include a lone surrogate. (1:14)
```
