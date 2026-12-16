## tokenizes: tokens

```
at-keyword[0,6|1,6] warning[7,8]:newline-in-string bad-string[6,7|7,7] whitespace[7,8] end=8
```

## parses: tree

```
Stylesheet[0,8]
  rules: AtRule[0,8] name="media" name[1,6]
    prelude[0]: BadString[6,7] value="'" value[7,7]
    prelude[1]: Whitespace[7,8] value="\n"
```

## parses: errors

```
warning[7,8]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
@media'
;

```

## prints {"mode":"minify"}: code

```
@media'
;
```

## prints {"mode":"copy"}: code

```
@media'

```
