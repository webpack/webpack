## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] comma[13,14] whitespace[14,15] ident[15,18] comma[18,19] whitespace[19,20] ident[20,25] comma[25,26] whitespace[26,27] ident[27,29] whitespace[29,30] left-curly-bracket[30,31] right-curly-bracket[31,32] end=32
```

## parses: tree

```
Stylesheet[0,32]
  rules: AtRule[0,32] name="media" name[1,6] block[30,32]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Comma[13,14] value=","
    prelude[3]: Whitespace[14,15] value=" "
    prelude[4]: Ident[15,18] value="tty"
    prelude[5]: Comma[18,19] value=","
    prelude[6]: Whitespace[19,20] value=" "
    prelude[7]: Ident[20,25] value="print"
    prelude[8]: Comma[25,26] value=","
    prelude[9]: Whitespace[26,27] value=" "
    prelude[10]: Ident[27,29] value="tv"
    prelude[11]: Whitespace[29,30] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen, tty, print, tv {
}

```

## prints {"mode":"copy"}: code

```
@media screen, tty, print, tv {}
```
