## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,16] semicolon[16,17] whitespace[17,18] right-curly-bracket[18,19] whitespace[19,20] ident[20,22] comma[22,23] whitespace[23,24] ident[24,26] comma[26,27] whitespace[27,28] ident[28,30] comma[30,31] whitespace[31,32] ident[32,33] whitespace[33,34] left-curly-bracket[34,35] whitespace[35,36] ident[36,41] colon[41,42] whitespace[42,43] ident[43,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
```

## parses: tree

```
Stylesheet[0,49]
  rules[0]: QualifiedRule[0,19] block[4,19]
    prelude[0]: Ident[0,1] value="b"
    prelude[1]: Whitespace[1,2] value=" "
    prelude[2]: Ident[2,3] value="a"
    prelude[3]: Whitespace[3,4] value=" "
    declarations: Declaration[6,16] name="color" name[6,11] value[13,16]
      value: Ident[13,16] value="red"
  rules[1]: QualifiedRule[20,49] block[34,49]
    prelude[0]: Ident[20,22] value="h1"
    prelude[1]: Comma[22,23] value=","
    prelude[2]: Whitespace[23,24] value=" "
    prelude[3]: Ident[24,26] value="h2"
    prelude[4]: Comma[26,27] value=","
    prelude[5]: Whitespace[27,28] value=" "
    prelude[6]: Ident[28,30] value="h3"
    prelude[7]: Comma[30,31] value=","
    prelude[8]: Whitespace[31,32] value=" "
    prelude[9]: Ident[32,33] value="a"
    prelude[10]: Whitespace[33,34] value=" "
    declarations: Declaration[36,46] name="color" name[36,41] value[43,46]
      value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
b a {
  color: red;
}
h1,
h2,
h3,
a {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,b a,h1,h2,h3{color:red}
```

## prints {"mode":"copy"}: code

```
b a { color: red; } h1, h2, h3, a { color: red; }
```
