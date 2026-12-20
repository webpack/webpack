## tokenizes: tokens

```
at-keyword[0,4|1,4] semicolon[4,5] at-keyword[5,11|6,11] whitespace[11,12] ident[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules[0]: AtRule[0,4] name=":x" name[1,4]
  rules[1]: AtRule[5,15] name="media" name[6,11] block[13,15]
    prelude[0]: Whitespace[11,12] value=" "
    prelude[1]: Ident[12,13] value="x"
```

## prints {"mode":"beautify"}: code

```
@\:x;
@media x {
}

```

## prints {"mode":"minify"}: code

```
@\:x;
```

## prints {"mode":"copy"}: code

```
@\:x;@media x{}
```
