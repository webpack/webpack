## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] right-curly-bracket[3,4] whitespace[4,5] ident[5,6] whitespace[6,7] left-curly-bracket[7,8] right-curly-bracket[8,9] whitespace[9,10] ident[10,11] whitespace[11,12] left-curly-bracket[12,13] right-curly-bracket[13,14] whitespace[14,15] ident[15,16] comma[16,17] whitespace[17,18] ident[18,19] comma[19,20] whitespace[20,21] ident[21,22] whitespace[22,23] left-curly-bracket[23,24] right-curly-bracket[24,25] end=25
```

## parses: tree

```
Stylesheet[0,25]
  rules[0]: QualifiedRule[0,4] block[2,4]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
  rules[1]: QualifiedRule[5,9] block[7,9]
    prelude[0]: Ident[5,6] value="b"
    prelude[1]: Whitespace[6,7] value=" "
  rules[2]: QualifiedRule[10,14] block[12,14]
    prelude[0]: Ident[10,11] value="c"
    prelude[1]: Whitespace[11,12] value=" "
  rules[3]: QualifiedRule[15,25] block[23,25]
    prelude[0]: Ident[15,16] value="d"
    prelude[1]: Comma[16,17] value=","
    prelude[2]: Whitespace[17,18] value=" "
    prelude[3]: Ident[18,19] value="e"
    prelude[4]: Comma[19,20] value=","
    prelude[5]: Whitespace[20,21] value=" "
    prelude[6]: Ident[21,22] value="f"
    prelude[7]: Whitespace[22,23] value=" "
```

## prints {"mode":"beautify"}: code

```
a {
}
b {
}
c {
}
d,
e,
f {
}

```

## prints {"mode":"copy"}: code

```
a {} b {} c {} d, e, f {}
```
