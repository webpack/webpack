## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] whitespace[10,11] ident[11,17] left-curly-bracket[17,18] right-curly-bracket[18,19] end=19
```

## parses: tree

```
Stylesheet[0,19]
  rules: AtRule[0,19] name="media" name[1,6] block[17,19]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="not"
    prelude[2]: Whitespace[10,11] value=" "
    prelude[3]: Ident[11,17] value="screen"
```

## prints {"mode":"beautify"}: code

```
@media not screen {
}

```

## prints {"mode":"copy"}: code

```
@media not screen{}
```
