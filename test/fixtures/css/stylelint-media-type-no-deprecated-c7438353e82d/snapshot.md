## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,14] whitespace[14,15] left-curly-bracket[15,16] right-curly-bracket[16,17] end=17
```

## parses: tree

```
Stylesheet[0,17]
  rules: AtRule[0,17] name="media" name[1,6] block[15,17]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,14] value="braille"
    prelude[2]: Whitespace[14,15] value=" "
```

## prints {"mode":"beautify"}: code

```
@media braille {
}

```

## prints {"mode":"copy"}: code

```
@media braille {}
```
