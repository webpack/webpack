## tokenizes: tokens

```
ident[0,1] whitespace[1,2] left-curly-bracket[2,3] whitespace[3,4] ident[4,5] colon[5,6] ident[6,19] whitespace[19,20] left-curly-bracket[20,21] whitespace[21,22] delim[22,23] colon[23,24] ident[24,29] whitespace[29,30] ident[30,31] colon[31,32] colon[32,33] ident[33,38] whitespace[38,39] left-curly-bracket[39,40] whitespace[40,41] ident[41,46] colon[46,47] whitespace[47,48] ident[48,51] semicolon[51,52] whitespace[52,53] right-curly-bracket[53,54] whitespace[54,55] right-curly-bracket[55,56] whitespace[56,57] ident[57,58] colon[58,59] ident[59,71] whitespace[71,72] left-curly-bracket[72,73] whitespace[73,74] ident[74,75] colon[75,76] colon[76,77] ident[77,82] whitespace[82,83] left-curly-bracket[83,84] whitespace[84,85] ident[85,90] colon[90,91] whitespace[91,92] ident[92,95] semicolon[95,96] whitespace[96,97] right-curly-bracket[97,98] whitespace[98,99] right-curly-bracket[99,100] whitespace[100,101] right-curly-bracket[101,102] end=102
```

## parses: tree

```
Stylesheet[0,102]
  rules: QualifiedRule[0,102] block[2,102]
    prelude[0]: Ident[0,1] value="a"
    prelude[1]: Whitespace[1,2] value=" "
    rules[0]: QualifiedRule[4,56] block[20,56]
      prelude[0]: Ident[4,5] value="b"
      prelude[1]: Colon[5,6] value=":"
      prelude[2]: Ident[6,19] value="first-of-type"
      prelude[3]: Whitespace[19,20] value=" "
      rules: QualifiedRule[22,54] block[39,54]
        prelude[0]: Delim[22,23] value="&"
        prelude[1]: Colon[23,24] value=":"
        prelude[2]: Ident[24,29] value="hover"
        prelude[3]: Whitespace[29,30] value=" "
        prelude[4]: Ident[30,31] value="i"
        prelude[5]: Colon[31,32] value=":"
        prelude[6]: Colon[32,33] value=":"
        prelude[7]: Ident[33,38] value="after"
        prelude[8]: Whitespace[38,39] value=" "
        declarations: Declaration[41,51] name="color" name[41,46] value[48,51]
          value: Ident[48,51] value="red"
    rules[1]: QualifiedRule[57,100] block[72,100]
      prelude[0]: Ident[57,58] value="b"
      prelude[1]: Colon[58,59] value=":"
      prelude[2]: Ident[59,71] value="last-of-type"
      prelude[3]: Whitespace[71,72] value=" "
      rules: QualifiedRule[74,98] block[83,98]
        prelude[0]: Ident[74,75] value="i"
        prelude[1]: Colon[75,76] value=":"
        prelude[2]: Colon[76,77] value=":"
        prelude[3]: Ident[77,82] value="after"
        prelude[4]: Whitespace[82,83] value=" "
        declarations: Declaration[85,95] name="color" name[85,90] value[92,95]
          value: Ident[92,95] value="red"
```

## prints {"mode":"beautify"}: code

```
a {
  b:first-of-type {
    &:hover i::after {
      color: red;
    }
  }
  b:last-of-type {
    i::after {
      color: red;
    }
  }
}

```

## prints {"mode":"minify"}: code

```
a{b:first-of-type{&:hover i:after{color:red}}b:last-of-type{i:after{color:red}}}
```

## prints {"mode":"copy"}: code

```
a { b:first-of-type { &:hover i::after { color: red; } } b:last-of-type { i::after { color: red; } } }
```
