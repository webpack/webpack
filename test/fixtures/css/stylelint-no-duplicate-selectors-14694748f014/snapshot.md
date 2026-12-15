## tokenizes: tokens

```
ident[0,5] comma[5,6] whitespace[6,7] ident[7,15] whitespace[15,16] left-curly-bracket[16,17] right-curly-bracket[17,18] semicolon[18,19] whitespace[19,20] ident[20,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules[0]: QualifiedRule[0,18] block[16,18]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Comma[5,6] value=","
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Ident[7,15] value="textarea"
    prelude[4]: Whitespace[15,16] value=" "
  rules[1]: QualifiedRule[18,31] block[29,31]
    prelude[0]: Semicolon[18,19] value=";"
    prelude[1]: Whitespace[19,20] value=" "
    prelude[2]: Ident[20,28] value="textarea"
    prelude[3]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
input,
textarea {
}
; textarea {
}

```

## prints {"mode":"copy"}: code

```
input, textarea {}; textarea {}
```
