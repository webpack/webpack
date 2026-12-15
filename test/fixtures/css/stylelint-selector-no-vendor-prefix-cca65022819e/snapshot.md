## tokenizes: tokens

```
ident[0,4] comma[4,5] whitespace[5,6] colon[6,7] ident[7,21] whitespace[21,22] ident[22,23] whitespace[23,24] left-curly-bracket[24,25] right-curly-bracket[25,26] end=26
```

## parses: tree

```
Stylesheet[0,26]
  rules: QualifiedRule[0,26] block[24,26]
    prelude[0]: Ident[0,4] value="body"
    prelude[1]: Comma[4,5] value=","
    prelude[2]: Whitespace[5,6] value=" "
    prelude[3]: Colon[6,7] value=":"
    prelude[4]: Ident[7,21] value="-ms-fullscreen"
    prelude[5]: Whitespace[21,22] value=" "
    prelude[6]: Ident[22,23] value="a"
    prelude[7]: Whitespace[23,24] value=" "
```

## prints {"mode":"beautify"}: code

```
body,
:-ms-fullscreen a {
}

```

## prints {"mode":"copy"}: code

```
body, :-ms-fullscreen a {}
```
