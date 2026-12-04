## tokenizes: tokens

```
export[0,6] name[7,11] name[12,16] string[17,23|18,22]="test" ;[23,24] end=25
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
