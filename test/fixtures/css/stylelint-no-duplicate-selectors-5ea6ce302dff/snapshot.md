## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] comma[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] semicolon[9,10] whitespace[10,11] ident[11,12] whitespace[12,13] left-curly-bracket[13,14] right-curly-bracket[14,15] end=15
```

## parses: tree

```
Stylesheet[0,15]
  rules[0]: QualifiedRule[0,9] block[7,9]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="b"
    prelude[3]: Comma[3,4] value=","
    prelude[4]: Whitespace[4,5] value=" "
    prelude[5]: Ident[5,6] value="c"
    prelude[6]: Whitespace[6,7] value=" "
  rules[1]: QualifiedRule[9,15] block[13,15]
    prelude[0]: Semicolon[9,10] value=";"
    prelude[1]: Whitespace[10,11] value=" "
    prelude[2]: Ident[11,12] value="a"
    prelude[3]: Whitespace[12,13] value=" "
```

## prints {"mode":"beautify"}: code

```
a b,
c {
}
; a {
}

```

## prints {"mode":"copy"}: code

```
a b, c {}; a {}
```
