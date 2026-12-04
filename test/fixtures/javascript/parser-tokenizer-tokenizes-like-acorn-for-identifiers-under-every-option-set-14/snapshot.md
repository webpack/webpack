## tokenizes: tokens

```
privateId[0,2|1,2]="x" privateId[3,10|4,10]="a" privateId[11,14|12,14]="𝐀" end=14
```

## parses: tree

```
undefined
```

## parses: errors

```
error[0,2]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:0)
```
