## tokenizes: tokens

```
import[0,6] *[7,8] name[9,13] string[14,19|15,18]="foo" end=20
```

## parses: tree

```
undefined
```

## parses: errors

```
error[9,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:9)
```
