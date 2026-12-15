## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,10] comma[10,11] whitespace[11,12] ident[12,15] comma[15,16] whitespace[16,17] ident[17,20] whitespace[20,21] left-curly-bracket[21,22] right-curly-bracket[22,23] end=23
```

## parses: tree

```
Stylesheet[0,23]
  rules: AtRule[0,23] name="media" name[1,6] block[21,23]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,10] value="tty"
    prelude[2]: Comma[10,11] value=","
    prelude[3]: Whitespace[11,12] value=" "
    prelude[4]: Ident[12,15] value="all"
    prelude[5]: Comma[15,16] value=","
    prelude[6]: Whitespace[16,17] value=" "
    prelude[7]: Ident[17,20] value="tty"
    prelude[8]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@media tty, all, tty {
}

```

## prints {"mode":"copy"}: code

```
@media tty, all, tty {}
```
