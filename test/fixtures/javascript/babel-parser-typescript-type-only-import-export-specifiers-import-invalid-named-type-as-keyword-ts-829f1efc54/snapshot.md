## tokenizes: tokens

```
import[0,6] {[7,8] name[9,13] name[14,16] if[17,19] }[20,21] name[22,26] string[27,32|28,31]="mod" ;[32,33] end=34
```

## parses: tree

```
undefined
```

## parses: errors

```
error[17,19]:unexpected-keyword
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Unexpected keyword 'if' (1:17)
```
