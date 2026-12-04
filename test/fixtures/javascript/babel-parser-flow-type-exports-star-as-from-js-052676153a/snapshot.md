## tokenizes: tokens

```
export[0,6] name[7,11] *[12,13] name[14,16] name[17,25] name[26,30] string[31,36|32,35]="foo" ;[36,37] end=38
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
