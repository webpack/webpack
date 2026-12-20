## tokenizes: tokens

```
at-keyword[0,6|1,6] whitespace[6,7] ident[7,13] comma[13,14] whitespace[14,15] ident[15,20] whitespace[20,21] left-curly-bracket[21,22] whitespace[22,23] right-curly-bracket[23,24] end=24
```

## parses: tree

```
Stylesheet[0,24]
  rules: AtRule[0,24] name="media" name[1,6] block[21,24]
    prelude[0]: Whitespace[6,7] value=" "
    prelude[1]: Ident[7,13] value="screen"
    prelude[2]: Comma[13,14] value=","
    prelude[3]: Whitespace[14,15] value=" "
    prelude[4]: Ident[15,20] value="print"
    prelude[5]: Whitespace[20,21] value=" "
```

## prints {"mode":"beautify"}: code

```
@media screen, print {
}

```

## prints {"mode":"copy"}: code

```
@media screen, print { }
```
