## tokenizes: tokens

```
import[0,6] name[7,16] name[17,21] string[22,38|23,37]="./somewhere.js" name[40,47] class[48,53] name[54,63] {[64,65] }[65,66] end=67
```

## parses: tree

```
undefined
```

## parses: errors

```
error[48,53]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (3:8)
```
