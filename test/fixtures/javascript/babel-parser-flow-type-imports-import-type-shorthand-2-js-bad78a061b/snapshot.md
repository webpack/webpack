## tokenizes: tokens

```
import[0,6] {[7,8] name[8,12] name[13,16] name[17,19] name[20,22] }[22,23] name[24,28] string[29,34|30,33]="foo" ;[34,35] end=36
```

## parses: tree

```
undefined
```

## parses: errors

```
error[13,16]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:13)
```
