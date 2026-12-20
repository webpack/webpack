## tokenizes: tokens

```
delim[0,1] colon[1,2] colon[2,3] ident[3,4] comma[4,5] whitespace[5,6] ident[6,7] whitespace[7,8] left-curly-bracket[8,9] right-curly-bracket[9,10] semicolon[10,11] whitespace[11,12] ident[12,13] whitespace[13,14] left-curly-bracket[14,15] right-curly-bracket[15,16] end=16
```

## parses: tree

```
Stylesheet[0,16]
  rules[0]: QualifiedRule[0,10] block[8,10]
    prelude[0]: Delim[0,1] value="*"
    prelude[1]: Colon[1,2] value=":"
    prelude[2]: Colon[2,3] value=":"
    prelude[3]: Ident[3,4] value="a"
    prelude[4]: Comma[4,5] value=","
    prelude[5]: Whitespace[5,6] value=" "
    prelude[6]: Ident[6,7] value="b"
    prelude[7]: Whitespace[7,8] value=" "
  rules[1]: QualifiedRule[10,16] block[14,16]
    prelude[0]: Semicolon[10,11] value=";"
    prelude[1]: Whitespace[11,12] value=" "
    prelude[2]: Ident[12,13] value="a"
    prelude[3]: Whitespace[13,14] value=" "
```

## prints {"mode":"beautify"}: code

```
*::a,
b {
}
; a {
}

```

## prints {"mode":"copy"}: code

```
*::a, b {}; a {}
```
