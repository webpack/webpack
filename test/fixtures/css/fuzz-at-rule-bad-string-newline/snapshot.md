## tokenizes: tokens

```
at-keyword[0,7|1,7] warning[8,9]:newline-in-string bad-string[7,8|8,8] whitespace[8,9] end=9
```

## parses: tree

```
Stylesheet[0,9]
  rules: AtRule[0,9] name="import" name[1,7]
    prelude[0]: BadString[7,8] value="'" value[8,8]
    prelude[1]: Whitespace[8,9] value="\n"
```

## parses: errors

```
warning[8,9]:newline-in-string
```

## prints {"mode":"beautify"}: code

```
@import'
;

```

## prints {"mode":"minify"}: code

```
@import'
;
```

## prints {"mode":"copy"}: code

```
@import'

```
