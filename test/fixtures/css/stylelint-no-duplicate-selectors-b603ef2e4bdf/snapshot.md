## tokenizes: tokens

```
ident[0,8] whitespace[8,9] left-curly-bracket[9,10] right-curly-bracket[10,11] semicolon[11,12] whitespace[12,13] ident[13,18] comma[18,19] whitespace[19,20] ident[20,28] whitespace[28,29] left-curly-bracket[29,30] right-curly-bracket[30,31] end=31
```

## parses: tree

```
Stylesheet[0,31]
  rules[0]: QualifiedRule[0,11] block[9,11]
    prelude[0]: Ident[0,8] value="textarea"
    prelude[1]: Whitespace[8,9] value=" "
  rules[1]: QualifiedRule[11,31] block[29,31]
    prelude[0]: Semicolon[11,12] value=";"
    prelude[1]: Whitespace[12,13] value=" "
    prelude[2]: Ident[13,18] value="input"
    prelude[3]: Comma[18,19] value=","
    prelude[4]: Whitespace[19,20] value=" "
    prelude[5]: Ident[20,28] value="textarea"
    prelude[6]: Whitespace[28,29] value=" "
```

## prints {"mode":"beautify"}: code

```
textarea {
}
; input,
textarea {
}

```

## prints {"mode":"copy"}: code

```
textarea {}; input, textarea {}
```
