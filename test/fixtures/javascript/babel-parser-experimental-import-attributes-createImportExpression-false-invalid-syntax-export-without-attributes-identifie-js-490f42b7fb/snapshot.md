## tokenizes: tokens

```
export[0,6] {[7,8] name[9,10] }[11,12] name[13,17] string[18,23|19,22]="foo" with[24,28] ;[28,29] end=30
```

## parses: tree

```
undefined
```

## parses: errors

```
error[28,29]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:28)
```
