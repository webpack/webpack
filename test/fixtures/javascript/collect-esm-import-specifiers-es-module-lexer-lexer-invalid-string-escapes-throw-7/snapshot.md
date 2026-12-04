## tokenizes: tokens

```
import[0,6] string[7,10|8,9]="a" with[11,15] {[16,17] name[18,22] :[22,23] error[27,27]:invalid-escape-sequence end=27
```

## parses: tree

```
undefined
```

## parses: errors

```
error[27,29]:invalid-escape-sequence
```

## parses: script

```
as the module
```

## prints {"mode":"minify"}: code

```
throws: Bad character escape sequence (1:27)
```
