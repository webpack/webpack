## tokenizes: tokens

```
ident[0,5] comma[5,6] whitespace[6,7] ident[7,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] semicolon[16,17] whitespace[17,18] ident[18,26] whitespace[26,27] left-curly-bracket[27,28] right-curly-bracket[28,29] end=29
```

## parses: tree

```
Stylesheet[0,29]
  rules[0]: QualifiedRule[0,16] block[14,16]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Comma[5,6] value=","
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Ident[7,13] value="button"
    prelude[4]: Whitespace[13,14] value=" "
  rules[1]: QualifiedRule[16,29] block[27,29]
    prelude[0]: Semicolon[16,17] value=";"
    prelude[1]: Whitespace[17,18] value=" "
    prelude[2]: Ident[18,26] value="textarea"
    prelude[3]: Whitespace[26,27] value=" "
```

## prints {"mode":"beautify"}: code

```
input,
button {
}
; textarea {
}

```

## prints {"mode":"copy"}: code

```
input, button {}; textarea {}
```
