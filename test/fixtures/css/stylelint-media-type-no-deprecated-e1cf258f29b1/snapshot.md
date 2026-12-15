## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] comma[13,14] whitespace[14,15] ident[15,20] comma[20,21] whitespace[21,22] ident[22,25] whitespace[25,26] left-curly-bracket[26,27] right-curly-bracket[27,28] end=28
```

## parses: tree

```
Stylesheet[0,28]
  rules: AtRule[0,28] name="media" name[1,6] block[26,28]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Comma[13,14] value=","
    prelude[3]: Whitespace[14,15] value=" "
    prelude[4]: Ident[15,20] value="print"
    prelude[5]: Comma[20,21] value=","
    prelude[6]: Whitespace[21,22] value=" "
    prelude[7]: Ident[22,25] value="tty"
    prelude[8]: Whitespace[25,26] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen, print, tty {
}

```

## prints {"mode":"copy"}: code

```
@media screen, print, tty {}
```
