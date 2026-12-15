## tokenizes: tokens

```
ident[0,5] comma[5,6] whitespace[6,7] ident[7,10] whitespace[10,11] left-curly-bracket[11,12] right-curly-bracket[12,13] semicolon[13,14] whitespace[14,16] ident[16,24] comma[24,25] whitespace[25,26] ident[26,33] whitespace[33,34] left-curly-bracket[34,35] right-curly-bracket[35,36] semicolon[36,37] whitespace[37,39] ident[39,47] whitespace[47,48] left-curly-bracket[48,49] right-curly-bracket[49,50] end=50
```

## parses: tree

```
Stylesheet[0,50]
  rules[0]: QualifiedRule[0,13] block[11,13]
    prelude[0]: Ident[0,5] value="input"
    prelude[1]: Comma[5,6] value=","
    prelude[2]: Whitespace[6,7] value=" "
    prelude[3]: Ident[7,10] value="div"
    prelude[4]: Whitespace[10,11] value=" "
  rules[1]: QualifiedRule[13,36] block[34,36]
    prelude[0]: Semicolon[13,14] value=";"
    prelude[1]: Whitespace[14,16] value="\n "
    prelude[2]: Ident[16,24] value="textarea"
    prelude[3]: Comma[24,25] value=","
    prelude[4]: Whitespace[25,26] value=" "
    prelude[5]: Ident[26,33] value="section"
    prelude[6]: Whitespace[33,34] value=" "
  rules[2]: QualifiedRule[36,50] block[48,50]
    prelude[0]: Semicolon[36,37] value=";"
    prelude[1]: Whitespace[37,39] value="\n "
    prelude[2]: Ident[39,47] value="textarea"
    prelude[3]: Whitespace[47,48] value=" "
```

## prints {"mode":"beautify"}: code

```
input,
div {
}
; textarea,
section {
}
; textarea {
}

```

## prints {"mode":"copy"}: code

```
input, div {};
 textarea, section {};
 textarea {}
```
