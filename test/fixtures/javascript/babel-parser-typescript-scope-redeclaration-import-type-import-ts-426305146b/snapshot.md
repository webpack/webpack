## tokenizes: tokens

```
import[0,6] name[7,11] {[12,13] name[14,21] }[22,23] name[24,28] string[29,36|30,35]="react" ;[36,37] import[38,44] {[45,46] name[47,54] }[55,56] name[57,61] string[62,69|63,68]="react" ;[69,70] end=71
```

## parses: tree

```
undefined
```

## parses: errors

```
error[12,13]:unexpected-token
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected token (1:12)
```
