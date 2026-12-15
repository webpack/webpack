## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] comma[10,11] whitespace[11,12] ident[12,15] comma[15,16] whitespace[16,17] ident[17,19] whitespace[19,20] left-curly-bracket[20,21] right-curly-bracket[21,22] end=22
```

## parses: tree

```
Stylesheet[0,22]
  rules: AtRule[0,22] name="media" name[1,6] block[20,22]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="tty"
    prelude[2]: Comma[10,11] value=","
    prelude[3]: Whitespace[11,12] value=" "
    prelude[4]: Ident[12,15] value="all"
    prelude[5]: Comma[15,16] value=","
    prelude[6]: Whitespace[16,17] value=" "
    prelude[7]: Ident[17,19] value="tv"
    prelude[8]: Whitespace[19,20] value=" "
```

## prints {"mode":"beautify"}: code

```
@media tty, all, tv {
}

```

## prints {"mode":"copy"}: code

```
@media tty, all, tv {}
```
