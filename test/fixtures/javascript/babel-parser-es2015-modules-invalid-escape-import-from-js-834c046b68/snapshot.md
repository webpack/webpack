## tokenizes: tokens

```
import[0,6] name[7,8] name[9,18]="from" string[19,22|20,21]="x" end=23
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,18]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
