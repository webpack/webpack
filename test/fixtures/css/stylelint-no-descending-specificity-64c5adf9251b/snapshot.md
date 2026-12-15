## tokenizes: tokens

```
ident[0,1] whitespace[1,2] ident[2,3] whitespace[3,4] left-curly-bracket[4,5] whitespace[5,6] ident[6,11] colon[11,12] whitespace[12,13] ident[13,16] semicolon[16,17] whitespace[17,18] right-curly-bracket[18,19] whitespace[19,20] ident[20,21] comma[21,22] whitespace[22,23] ident[23,25] comma[25,26] whitespace[26,27] ident[27,29] comma[29,30] whitespace[30,31] ident[31,33] whitespace[33,34] left-curly-bracket[34,35] whitespace[35,36] ident[36,41] colon[41,42] whitespace[42,43] ident[43,46] semicolon[46,47] whitespace[47,48] right-curly-bracket[48,49] end=49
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
    prelude[0]: Ident[20,21] value="a"
    prelude[1]: Comma[21,22] value=","
    prelude[2]: Whitespace[22,23] value=" "
    prelude[3]: Ident[23,25] value="h1"
    prelude[4]: Comma[25,26] value=","
    prelude[5]: Whitespace[26,27] value=" "
    prelude[6]: Ident[27,29] value="h2"
    prelude[7]: Comma[29,30] value=","
    prelude[8]: Whitespace[30,31] value=" "
    prelude[9]: Ident[31,33] value="h3"
    prelude[10]: Whitespace[33,34] value=" "
    declarations: Declaration[36,46] name="color" name[36,41] value[43,46]
      value: Ident[43,46] value="red"
```

## prints {"mode":"beautify"}: code

```
b a {
  color: red;
}
a,
h1,
h2,
h3 {
  color: red;
}

```

## prints {"mode":"minify"}: code

```
a,b a,h1,h2,h3{color:red}
```

## prints {"mode":"copy"}: code

```
b a { color: red; } a, h1, h2, h3 { color: red; }
```
