## tokenizes: tokens

```
name[0,7] name[8,14] string[15,20|16,19]="foo" {[21,22] name[23,30] export[31,37] name[38,47] name[48,51] {[52,53] }[53,54] name[55,62] name[63,69] .[69,70] name[70,77] :[77,78] name[79,85] ;[85,86] }[87,88] end=89
```

## parses: tree

```
undefined
```

## parses: errors

```
error[8,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:8)
```
