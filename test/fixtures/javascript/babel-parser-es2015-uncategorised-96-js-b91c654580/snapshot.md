## tokenizes: tokens

```
import[0,6] default[7,14] name[15,19] string[20,25|21,24]="foo" end=25
```

## parses: tree

```
undefined
```

## parses: errors

```
error[7,14]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:7)
```
